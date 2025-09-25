
const budgetOptions = [
  {
    id: 1,
    title: 'Cheap',
    desc: 'Stay conscious of costs',
    icon: '🤑',
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 2,
    title: 'Moderate',
    desc: 'Keep cost on the average side',
    icon: '💲',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    id: 3,
    title: 'Luxury',
    desc: "Don't worry about cost",
    icon: '💸',
    color: 'bg-purple-100 text-purple-600',
  },
];


function Budget({handleSelectOption , handleOnSend} : {handleSelectOption : any , handleOnSend : any}) {
  return (
    <div className = 'p-3 grid grid-cols-3 gap-2 items-center mt-1'>
      {
        budgetOptions.map((item) => (
          <div
            key = {item.id}
            className = 'mx-2 flex justify-start my-3 gap-3 p-3 px-2 rounded-2xl border border-transparent bg-white/20 hover:border-[#6B4E2E] cursor-pointer text-[#3B2F2F] transform transition-transform duration-300 hover:scale-110'
            onClick = {() => {handleSelectOption(item.title + " and " + item.desc); handleOnSend()}}
          >
            <h2>{item.icon}</h2>
            <h2>{item.title}</h2>
          </div>
        ))
      }
    </div>
  )
}

export default Budget
