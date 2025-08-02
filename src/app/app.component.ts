import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ConditionalStatements';

  constructor(){
   //if Statement

  let age:number=25

    if(age>=18){
        console.log("You are eligible for vote...!");
    }


  //if...else Statement

  let marks:number=45

    if(marks>=35){
      console.log("Pass..!");
    }else{
      console.log("Fail..!");
    }

  //if...else if...else Ladder

    if(marks>=35){
      console.log("Pass");
    }else if(marks<35){
      console.log("Exlent..!");
    }else{
      console.log("Yor result is pending. Try after some days...!");
    }


  //switch Statement
  let day:number=2

    switch(day){
      case 1:
      console.log("Sunday")
      break
       case 2:
      console.log("Monday")
      break
       case 3:
        console.log("Tuesday")
        break
      case 4:
        console.log("Wensday")
        break
       default :
        console.log("Other day");
    }

  //Ternary Operator (Shortcut for if...else)

  let isLogin:boolean=true
  let message:string='';

  message = isLogin ? "Welcome back" : "Please login"
  console.log(message)
  }


}
