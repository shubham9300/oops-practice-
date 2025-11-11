// // Object
// const  principal={
// student:"raju",
// teacher:"ravindra",

// greet(){
//   console.log(`this is ${this.student}my student`)
// }

// }
// principal.greet();

// // classes and constructor
// class   Principal{
//   constructor(student,teacher){
//     this.student=student;
//     this.teacher=teacher;
//   }
// greet(){
//   console.log(`hi hellow my age is  ${this.teacher}`);
// }

// }
// const p1 = new Principal ("raju","ravindra")
// p1.greet();

// // inharitance
// class Boy extends Principal {
//   constructor(student, teacher, pion) {
//     super(student, teacher); // parent class constructor call
//     this.pion = pion;
//   }

//   well() {
//     console.log(`${this.teacher} this is my pion `);
//   }
// }

// // ✅ Make object of child class (Boy)
// const s1 = new Boy("raju", "ravindra", "king");
// s1.greet(); // from parent class
// s1.well();  // from child class

// object making
// const village={
//   name:"madai",
//   district:"jabalpur",
//   greet(){
//     console.log(`this is ${this.name} and district is ${this.district}`)
//   }
// }
// village.greet();
// // classes and objct 
// class Village{
//   constructor(name,district){
// this.name=name,
// this.district=district
//   }
// greet(){
//   console.log(`hi ,updated data for ${this.district}`)
// }

// }
// v1= new Village("madai","jabalpur");
// v1.greet()
// const friend = {
//   name: "tata",
//   bike: "hero",

//   greet() {
//     console.log(`this is name of the bike is ${this.bike}`)

//   }
// }
// friend.greet();

// // class and the constructor

// class Friend {

//   constructor(name, bike) {
//     this.name = name,
//       this.bike = bike
//   }

//   greet() {
//     console.log(`this is new update now this is the second hand bike company name ${this.name}`)
//   }


// }
// r1 = new Friend("tata", "hero");
// r1.greet();

// // inharitance 

// class Base extends Friend {
//   constructor(name, bike, injan) {
//     super(name, bike);
//     this.injan = injan
//   }
//   repair() {
//     console.log(`this is new inheritance contenet name is ${this.bike} and in bike new injan is add name is ${this.injan}`)
//   }

// }
// const q1 = new Base("tata", "hero", "indian")
// q1.greet();
// q1.repair()

// create a Object
// const medicine = {
//   name: "tablet",
//   fever: "paracetamol",
//   bomating: "bometail",
//   greet() {
//     console.log(`this is fever ${this.name} and tablet name is  ${this.fever} and second name is ${this.bomating} which is taken in the time of when we feel vomating`)
//   }
// }
// medicine.greet();
// // create the classes and the constructor
// class Medicine {
//   constructor(name, fever, bomating) {
//     this.name = name;
//       this.fever = fever;
//       this.bomating = bomating;
//   }
//   greet() {
//     console.log(`now,updated data is addedthis is fever ${this.name} and tablet name is  ${this.fever} and name is ${this.bomating} which is doctor recomanded`)
//   }

// }
// a1 = new Medicine("tablet", "paracetamol", "bometail")
// a1.greet();
// create the inharetacnec
// class Hospital extends Medicine {

//   constructor(name, fever, bomating, dischargepecent) {
//     super(name, fever, bomating)
//     this.dischargepecent = dischargepecent
//   }
//   sister() {
//     console.log(`now, sister will take care of everything this is fever ${this.name} and tablet name is  ${this.fever} and second name is ${this.bomating} which is taken in the time of when we feel vomating`)
//   }

// }
// b1 = new Hospital("tablet", "paracetamol", "bometail", "arjun 46 years old");
// b1.greet();
// b1.sister();

// create the encapsulatiob (data hiding)
// class BankAccount {
// #balance =0;
//  deposite(amount){
//   this.#balance += amount;
//  }
// getBalance(){
//   return this.#balance;
// }
// }
// const acc= new BankAccount();
// acc.deposite(1000)
// console.log(acc.getBalance());

// class Subject{
//  #marks=100;

//  add(number){
// this.#marks -=number;
//  }

//  getmarks(){
// return this.#marks
//  }

// }
// const mr=new Subject();
// mr.add(30)
// console.log(mr.getmarks());



// encapsulation
// class Money{
// #totalmoney=0;
// addmoney(amount){
// this.#totalmoney+=amount

// }
// realamount(){
//   return this.#totalmoney
// }

// }
// const t1=new Money()
// t1.addmoney(8700,"rs")
// console.log(t1.realamount())

// creat a Object
// const video={
// office:"table",
// school:"student",
// earth:"climate",



// greet(){
//   console.log(`wlecome to videos of school ${this.school}`)
// }

// }
// video.greet();
// // create the class and the constructor
// class Video{

// constructor(office,school,earth){
// this.office=office;
// this.school=school;
// this.earth=earth;
// }
// greet(){
//   console.log(`passes the new massege for the todadys ${this.earth}`)
// }

// }
// a1=new Video("table","student","climate")
// a1.greet();

// create the inharitance
// class Image extends Video{
// constructor(office,school,earth,child){
// super(office,earth,school)
// this.child=child;
// }
// baby(){
//   console.log(`now table is part of ${this.earth} `)


// }

// }
// b1=new Image("table","student","climate","pamper")
// b1.greet();
// b1.baby();

// create the basic incasulation


// class Balance{
// #recentamount=0;

// add(money){
// this.#recentamount+=money;

// }

// get(){
//   return this.#recentamount;

// }
// }
// const w1=new Balance();
// w1.add(3450)
// console.log(w1.get())

// create the polymorphism
// class Animal{
//   speak(){
// console.log("animal can make the sound better as to traffic signal")
//   }
  
// }
// r1=new Animal();
// r1.speak(.

  
// )


