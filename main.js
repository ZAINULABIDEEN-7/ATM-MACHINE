// # ATM BY ZAIN UL ABIDEEN IN TYPESCRIPT
// THIS SOMEWHAT COMPLEX TYPESCRIPT/NODE.JS PROJECT IS A CONSOLE-BASED APPLICATION. WHEN THE SYSTEM STARTSTHE USER IS PROMPTED WITH A 
// USER ID AND USER PIN. AFTER ENTERING THE DETAILS SUCESSFULLY, THE ATM FUNCTIONALITIES ARE UNLOCKED. ALL THE USER DATA IS GENERATED RANDOMLY.
import inquirer from "inquirer";
// let user = await inquirer.prompt([
//     { type: "string", name: "cardholdername", message: "Welcome Zain ul Abideen" },
//     { type: "string", name: "cardholdername", message: "Welcome Zain ul Abideen" },
// ])
let mybalance = 10000;
let mypin = 987123;
let pinAnswer = await inquirer.prompt({
    name: "pin",
    message: "enten your pin",
    type: "number"
});
if (pinAnswer.pin === mypin) {
    console.log("correct pin code!!!");
    let operationAns = await inquirer.prompt([
        {
            name: "operation",
            message: "please select option",
            type: "list",
            choices: ["withdraw", "check balance"]
        }
    ]);
    if (operationAns.operation === "withdraw") {
        let amountAns = await inquirer.prompt([
            {
                name: "amount",
                message: "enter your amount",
                type: "number",
            }
        ]);
        mybalance -= amountAns.amount;
        console.log("your remining balance is:" + mybalance);
    }
    else if (operationAns.operation === "check balance") {
        console.log("your balance is:" + mybalance);
    }
}
else {
    console.log("Incorrect pin number");
}
