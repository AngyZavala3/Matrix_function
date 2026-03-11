function matrix(num){
  let num1="";
  for(let i = 0; i < num; i++){
    
    for(let j=0; i<num;i++){
       num1=num1+`[${i},${j}]`
    }num=num+"\n";
  }console.log(num1);
}matrix(5)
