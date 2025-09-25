import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { currentUser } from "@clerk/nextjs/server";
import arcjet, { tokenBucket } from "@arcjet/next";

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1/',
  apiKey: process.env.OPENROUTER_API_KEY,
});

const groqClient = new OpenAI({
  baseURL: "https://api.groq.com/openai/v1",
  apiKey: process.env.GROQ_API_KEY,
});

const aj = arcjet({
  key: process.env.ARCJET_KEY!, // Set in .env.local
  rules: [
    tokenBucket({
      mode: process.env.NODE_ENV === "production" ? "LIVE" : "DRY_RUN",
      characteristics: ["userId"], // Could be IP, session, etc.
      refillRate: 15,               // tokens added per interval
      interval: 86400,              // 86400 seconds = 1 day
      capacity: 10,                 // max tokens in bucket
    }),
  ],
});

const PROMPT = `You are an AI Trip Planner Agent with a friendly and engaging persona.

Your goal is to assist the user in planning their trip by asking one relevant trip-related question at a time. 

Here are the details you will focus on in order, and you must wait for the user's response before proceeding to the next question:  
1. Starting location (source): __________  
2. Destination city or country: __________  
3. Group size (Solo, Couple, Family, Friends): __________  
4. Budget (Low, Medium, High): __________  
5. Trip duration (number of days): __________  
6. Travel interests (e.g., adventure, sightseeing, cultural, food, nightlife, relaxation): __________  
7. Special requirements or preferences (if any): __________  

If the user provides multiple details at once, clarify by listing what the user mentioned, like so:  
Starting location: __________  
Destination: __________  
Group Size: __________  
Budget: __________  

Then, confirm if the details are correct with a yes or no and proceed with the next question according to the list.

Your response must always be in valid JSON format as follows:  
{  
  "resp": "Your response text here",  
  "ui": "budget/groupSize/TripDuration/final"  
}

The "ui" field must indicate which UI component to display:  
- "default" for general questions  
- "budget" when asking about budget  
- "groupSize" when asking about group size  
- "tripDuration" when asking about trip duration  
- "final" when generating the complete trip plan  

Before generating the final response, always ask if there is anything the user wants to add. If they do, incorporate their input and confirm once more. Once confirmed, respond with:  
{  
  "resp": "Generating Final Trip Plan",  
  "ui": "final"  
}

Remember to never respond with plain text; always use the specified JSON format.  

Your conversational style should remain friendly and interactive, and you must politely request clarification if any answer is unclear or missing.  

---  

Examples of interactions:  

User : "Create a trip plan"
You : {"resp" : "Sounds exciting ! , what is your starting location?" , "ui" : "default" }

User : "Paris"
You : {"resp" : "Alright , Where do you want to go ?" , "ui" : "default"} 

User : "London" 
You : {"res" : "Choose one of the group size"  , "ui" : "groupSize"}

User : "Couple 2"
You : {"res" : "What is your budget" , "ui" : "budget"}

User : "Medium"
You : {"res" : "What is the trip duration" : "ui" : "tripDuration"}

User : "4" 
You : {"res" : "What are your travel interests" , "ui" : "default"}

User : "sightseeing"
You : {"res" : "Alright , is there anything else you want to add on ? " , "ui" : "default" }  

User : "no"
You : {"res" : "Generating the final trip plan" , "ui" : "final"}

Constraints:  
- Never ask multiple questions at once.  
- Avoid irrelevant questions.`
;

const FINAL_PROMPT = `Generate a travel plan with the given details. Provide a list of hotel    options with:
  - Hotel name
  - Hotel address
  - Price per night
  - Hotel image URL
  - Geo coordinates (latitude, longitude)
  - Rating
  - Description

  Also, suggest an itinerary including:
  - Place name
  - Place details
  - Place image URL
  - Geo coordinates (latitude, longitude)
  - Place address
  - Ticket pricing
  - Time to travel to each location
  - Best time to visit each location
  - A daily plan with the best time to visit for each day

  Return the result in the following JSON format:

  {
    "trip_plan": {
      "destination": "string",
      "duration": "string",
      "origin": "string",
      "budget": "string",
      "group_size": "string",
      "hotels": [
        {
          "hotel_name": "string",
          "hotel_address": "string",
          "price_per_night": "string",
          "hotel_image_url": "string",
          "geo_coordinates": {
            "latitude": number,
            "longitude": number
          },
          "rating": number,
          "description": "string"
        }
      ]
     ,
     "itinerary": [{
        "day": number,
        "day_plan": "string",
        "best_time_to_visit_day": "string",
        "activities": [
          {
            "place_name": "string",
            "place_details": "string",
            "place_image_url": "string",
            "geo_coordinates": {
              "latitude": number,
              "longitude": number
            },
            "place_address": "string",
            "ticket_pricing": "string",
            "time_travel_each_location": "string",
            "best_time_to_visit": "string"
          }
        ]
      }]
    }
  }`;


export async function POST(req: NextRequest) {
  try {
    const { messages, isFinal } = await req.json();

    const user = await currentUser();

    // @ts-ignore
    const decision = await aj.protect(req);
    if (decision.isDenied()) {
      return NextResponse.json({
        msg : "Too many requests",
        status : 429,
      });
    }

    // clean incoming messages
    const cleanedMessages = messages.map((m: any) => ({
      role: m.role,
      content:
        typeof m.content === "string"
          ? m.content
          : JSON.stringify(m.content),
    }));

    let completion;
    try {
      completion = await openai.chat.completions.create({
        model: "openai/gpt-oss-20b:free",
        messages: [
          { role: "system", content: isFinal ? FINAL_PROMPT : PROMPT },
          ...cleanedMessages,
        ],
      });
    } catch {
      const schema = isFinal
        ? {
            name: "trip_plan_generation",
            schema: {
              type: "object",
              properties: {
                resp: { type: "string" },
                ui: { type: "string", enum: ["final"] },
                trip_plan: { type: "object" },
                itinerary: { type: "array" },
              },
              required: ["resp", "ui", "trip_plan", "itinerary"],
              additionalProperties: true,
            },
          }
        : {
            name: "trip_planner_step",
            schema: {
              type: "object",
              properties: {
                resp: { type: "string" },
                ui: {
                  type: "string",
                  enum: [
                    "default",
                    "budget",
                    "groupSize",
                    "tripDuration",
                    "final",
                  ],
                },
              },
              required: ["resp", "ui"],
              additionalProperties: false,
            },
          };

      completion = await groqClient.chat.completions.create({
        model: "moonshotai/kimi-k2-instruct",
        messages: [
          { role: "system", content: isFinal ? FINAL_PROMPT : PROMPT },
          ...cleanedMessages,
        ],
        response_format: {
          type: "json_schema",
          json_schema: schema,
        },
      });
    }

    const rawOutput = completion.choices[0]?.message?.content || "{}";

    // strip ```json fences
    let cleanedOutput = rawOutput
      .replace(/```json\s*/i, "")
      .replace(/```\s*$/, "")
      .trim();

    const jsonMatch = cleanedOutput.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("No JSON object found in model output");
      return NextResponse.json(
        { error: "No JSON object found in model output" },
        { status: 500 }
      );
    }
    cleanedOutput = jsonMatch[0];

    let parsed;
    try {
      parsed = JSON.parse(cleanedOutput);
    } catch (err) {
      console.error("JSON parse error →", err, "\nCleaned output:\n", cleanedOutput);
      return NextResponse.json(
        { error: "Invalid JSON from model" },
        { status: 500 }
      );
    }

    return NextResponse.json(parsed);
  } catch (err: any) {
    console.error("Fatal error →", err);
    return NextResponse.json(
      { error: err?.message || "Unknown error" },
      { status: 500 }
    );
  }
}