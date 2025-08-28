function Random(){
  let number = Math.random() * 512;
  return <h1 style={{'background-color':'pink'}}> This is Random Number: {Math.round(number)}</h1>
}

export default Random;