let player = {
    name: "Olusola",
    chips: 1450
    // sayHello: function(){
    //     console.log("Heisann!")
    // }
}

// player.sayHello()

let sum = 0
let hasBlackJack = false 
let isAlive = false
let cards = []
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")




let playerEl = document.getElementById("player-el")

playerEl.textContent = player.name +": $" + player.chips


function getRandomCard() {
    let randomNumber = Math.floor(Math.random() * 13 ) +1
    if (randomNumber > 10){
        return 10
    } else if (randomNumber === 1){
        return 11
    } else  {
        return randomNumber
    }
}

function startGame(){ 
    isAlive = true
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard ]
    sum = firstCard + secondCard
    renderGame()
}

function renderGame(){ 
    cardsEl.textContent = "Cards: "

    for (let i=0; i < cards.length; i++){
        cardsEl.textContent += cards[i] + " "
    }

    sumEl.textContent = "Sum:"+ " " + sum 
    if (sum <= 20) {
    message=("Do you want to draw a new card?")
    } else if (sum === 21) {
        message=("You've got Blackjack!")
        hasBlackJack = true
    } else {
        message =("You're out of the game!")
        isAlive = false
    }
    messageEl.textContent = message
}



function newCard(){ 
    if (isAlive === true && hasBlackJack === false) {
        let addNewCard = getRandomCard()
        sum += addNewCard
        cards.push(addNewCard)
        renderGame()
    }    
}



// function arrangeFruits(){
//     for (i=0; i< fruit.length; i++) {
//         if (fruit[i] === "apple"){
//             appleShelf.textContent += "apple"
//         }else if (fruit[i] === "orange"){
//             orangeShelf.textContent +="orange"
//         } 
//     }
// }

// arrangeFruits()

// let randomIndexOne = Math.floor(Math.random() * fighter.length)
// let randomIndexTwo = Math.floor(Math.random() * fighter.length)
// console.log(fighters[randomIndexOne] + " vs " + fighters[randomIndexTwo])

// let hands = ["rock", "paper", "scissors"]

// function getHand(){
//     let randomIndex = Math.floor(Math.random()*3) 
//     return hands[randomIndex]
// }

// console.log(getHand())





// let dayOfMonth = 13
// let weekDay = "Friday" 

// if (dayOfMonth === 13 && weekDay === "Friday"){
//     console.log("😒")
// }


// let largeCountries = ["Tuvalu","India", "USA","Indonesia", "Monaco"]

// largeCountries.pop()
// largeCountries.push("Pakistan")
// largeCountries.shift()
// largeCountries.unshift("China")

// console.log(largeCountries)



// let largeCountries = ["China", "India", "USA", "Indonesia", "Pakistan"]


// console.log("The 5 largest countries in the world:")
// for (i=0; i<largeCountries.length; i++){
//     console.log("- " + largeCountries[i])
// }



// let age = 75

// if (age < 6){
//     discount ="Free"
   
// }else if (age < 18){
//     discount ="Child discount"
    
// }else if (age < 27){
//     discount="Student discount"
// }else if (age < 67){
//    discount="Full price" 
// }else {discount = "Senior citizen discount"}

// console.log(discount)





// let person = {
//     name: "Olusola",
//     age: 21,
//     country: "Nigeria"
// }

// function logData(){
//     console.log (person.name + " is " + person.age + " and lives in " +person.country)
// }

// logData()





// let castleListing = {
//     title: "Live like a king",
//     price: 190,
//     isSuperHost: true,
//     images: ["img/castle.png", "img/castle.avif"]
// }

// console.log(castleListing.price)
// console.log(castleListing.isSuperHost)

// let course = {
//     title: "Learn CSS grid for free",
//     lessons: 16,
//     creator: "Olusola Ayobamiji Ogunmokun",
//     length: 63,
//     level: 2,
//     isFree: true,
//     tags: ["html", "css"]
// }

// console.log(course.length)







// let likesDocumentries = false
// let likesStartups = true

// if (likesDocumentries === true || likesStartups === true){
//     recommendMovie()   
// }

// function recommendMovie() {
//     console.log("Hey, Check out this new film we think you will like!")
// }


// let hasSolvedChallenge = true
// let hasHintsLeft = false

// if (hasSolvedChallenge === false || hasHintsLeft === false){
//    showSolution() 
// }

// function showSolution() {
//     console.log("Showing the solution.....")
// }


// let hasCompletedCourse = true 
// let givesCertificate = true

// if (hasCompletedCourse === true && givesCertificate === true){
//     generateCertificate()
// }

// function generateCertificate() {
//     console.log ("Generating certificate.......")
// }






// function rollDice(){
//     let randomNumber = Math.floor (Math.random()  * 6) + 1
//     return randomNumber
// }




// let player1Time = 102
// let player2Time = 107

// function getTotalRaceTime(){
//     return player1Time + player2Time
// }

// let totalTime = getTotalRaceTime()

// console.log(totalTime)





// let messages = [
//     "Hey, how's it going",
//     "I'm great, thank you!",
//     "All good. Been working on my portfolio lately.",
//     "Same here!",
//     "Great to hear",
//     "Are you kidding me"
// ]


// DRY - Don't repeat yourself
// console.log(messages[0])
// console.log(messages[1])
// console.log(messages[2])
// console.log(messages[3])

// for (let i = 0; i < messages.length; i += 1) {
//     console.log(messages[i])
// }

// let sentence = ["Hello", "my", "name", "is", "Per"]
// let greetingEl = document.getElementById("greeting-el")


// for (let i=0; i < sentence.length; i++){
//     greetingEl.textContent += sentence[i]  + " "  
// }

// let cards = [7 , 3 , 5]

// for (let i = 0; i < cards.length; i++){
//     console.log(cards[i])
// }





// for (let i = 0; i < 6; i += 1) {
//     console.log(i)
// }

// for (let i = 10; i < 101; i += 10) {
//     console.log(i)
// }






// for ( let count = 10; count < 21; count +=1 ) {

//     console.log(count)

// }





// let cards = [7, 4]

// cards.push(6)

// console.log(cards)

// console.log(featuredPosts[2])

// let experience = [
//     "CEO at Scrimba",
//     "Frontend developer at Xenetah",
//     "People counter for Norstat"
// ]

// let newMessage = "same here!"
// experience.pop()

// console.log(experience) 






// console.log(hasBlackJack)

// let hasDiscountCode  = true

// function processOrder() {
//     if (hasDiscountCode){
//         console.log('Discount applied too food order')
//         hasDiscountCode = false
//     } else {
//         console.log('No discount applied')
//     }
// }
 
// processOrder()
// processOrder()


// let age = 100

// if (age < 100){
//     console.log("You are not eligible")
// } else if (age === 100){
//     console.log("Here is your birthday card from the King!")
// } else {
//     console.log("Not eligible, you have already gotten one")
// }