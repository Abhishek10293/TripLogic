import React from 'react'

const groupOptions = [{ 
    id: "solo", 
    title: "Solo", 
    desc: "A solo traveler", 
    icon: "🧍",
    people: 1 
  },
  { 
    id: "couple", 
    title: "Couple", 
    desc: "Two people traveling together", 
    icon: "💑", 
    people: 2 
  },
  { 
    id: "family", 
    title: "Family", 
    desc: "Family trip with kids", 
    icon: "👨‍👩‍👧‍👦", 
    people: 4 
  },
  { 
    id: "friends", 
    title: "Friends", 
    desc: "Traveling with friends", 
    icon: "🧑‍🤝‍🧑", 
    people: 3 
  }];

function GroupSize({handleSelectOption , handleOnSend} : {handleSelectOption : any , handleOnSend : any}) {
  return (
    <div className = 'p-3 grid grid-cols-2 gap-2 items-center mt-1'>
      {
        groupOptions.map((item) => (
          <div
            key = {item.id}
            className = 'mx-2 flex justify-start my-3 gap-5 p-3 rounded-2xl border border-transparent bg-white/20 hover:border-[#6B4E2E] cursor-pointer text-[#3B2F2F] transform transition-transform duration-300 hover:scale-110'
            onClick = {() => {handleSelectOption(item.title); handleOnSend()}}
          >
            <h2>{item.icon}</h2>
            <h2>{item.title}</h2>
          </div>
        ))
      }
    </div>
  )
}

export default GroupSize
