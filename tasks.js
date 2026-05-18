// завдання для самостійної роботи

console.log("==================================");
console.log("ДОДАТКОВІ ЗАВДАННЯ");
console.log("==================================");

// завдання 2
// Аналіз числового масиву
console.log("=== ЗАВДАННЯ 2. АНАЛІЗ ЧИСЛОВОГО МАСИВУ ===");

const analyzeNumbers = (numbers) => {
    if (numbers.length === 0) {
        return {
            min: 0,
            max: 0,
            average: 0,
            median: 0
        };
    }

    const sortedNumbers = [...numbers].sort((a, b) => a - b);

    let sum = 0;

    for (const number of numbers) {
        sum += number;
    }

    const min = sortedNumbers[0];
    const max = sortedNumbers[sortedNumbers.length - 1];
    const average = sum / numbers.length;

    let median;
    const middle = Math.floor(sortedNumbers.length / 2);

    if (sortedNumbers.length % 2 === 0) {
        median = (sortedNumbers[middle - 1] + sortedNumbers[middle]) / 2;
    } else {
        median = sortedNumbers[middle];
    }

    return {
        min: min,
        max: max,
        average: average,
        median: median
    };
};

const numbers = [15, 7, 22, 4, 18, 10, 31, 9];
const result = analyzeNumbers(numbers);

console.log("Початковий масив:", numbers);
console.log("Мінімальне значення:", result.min);
console.log("Максимальне значення:", result.max);
console.log("Середнє арифметичне:", result.average.toFixed(2));
console.log("Медіана:", result.median);
console.log("----------------------------------");

// завдання 5
// Калькулятор кошика товарів
console.log("=== ЗАВДАННЯ 5. КОШИК ТОВАРІВ ===");

const shoppingCart = {
    items: [
        {
            name: "Книга з JavaScript",
            price: 40,
            quantity: 1,
            discountPercentage: 10
        },
        {
            name: "Зошит",
            price: 5,
            quantity: 3,
            discountPercentage: 0
        },
        {
            name: "Онлайн-курс",
            price: 100,
            quantity: 1,
            discountPercentage: 20
        },
        {
            name: "Навушники",
            price: 60,
            quantity: 2,
            discountPercentage: 15
        }
    ],

    calculateTotal: function () {
        let total = 0;

        for (const item of this.items) {
            const discountAmount = item.price * item.discountPercentage / 100;
            const priceAfterDiscount = item.price - discountAmount;
            const itemTotal = priceAfterDiscount * item.quantity;

            console.log(`Товар: ${item.name}`);
            console.log(`Ціна за одиницю: ${item.price}$`);
            console.log(`Кількість: ${item.quantity}`);
            console.log(`Знижка: ${item.discountPercentage}%`);
            console.log(`Сума за товар: ${itemTotal.toFixed(2)}$`);
            console.log("----------------------------------");

            total += itemTotal;
        }

        return total;
    }
};

const totalPrice = shoppingCart.calculateTotal();

console.log(`Загальна сума кошика: ${totalPrice.toFixed(2)}$`);
console.log("----------------------------------");

// Завдання 11
// Камінь, ножиці, папір
console.log("=== ЗАВДАННЯ 11. КАМІНЬ, НОЖИЦІ, ПАПІР ===");

const getComputerChoice = () => {
    const choices = ["камінь", "ножиці", "папір"];
    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
};

const checkRoundWinner = (userChoice, computerChoice) => {
    if (userChoice === computerChoice) {
        return "draw";
    }

    switch (userChoice) {
        case "камінь":
            return computerChoice === "ножиці" ? "user" : "computer";

        case "ножиці":
            return computerChoice === "папір" ? "user" : "computer";

        case "папір":
            return computerChoice === "камінь" ? "user" : "computer";

        default:
            return "wrong";
    }
};

const playGame = (userMoves) => {
    let userScore = 0;
    let computerScore = 0;
    let roundNumber = 1;

    console.log("Початок гри Best of 3");
    console.log("Ходи користувача:", userMoves);
    console.log("----------------------------------");

    for (const userMove of userMoves) {
        if (userScore === 2 || computerScore === 2) {
            break;
        }

        const computerMove = getComputerChoice();
        const roundWinner = checkRoundWinner(userMove, computerMove);

        console.log(`Раунд ${roundNumber}`);
        console.log(`Користувач обрав: ${userMove}`);
        console.log(`Комп'ютер обрав: ${computerMove}`);

        if (roundWinner === "user") {
            userScore++;
            console.log("Результат раунду: переміг користувач");
        } else if (roundWinner === "computer") {
            computerScore++;
            console.log("Результат раунду: переміг комп'ютер");
        } else if (roundWinner === "draw") {
            console.log("Результат раунду: нічия");
        } else {
            console.log("Помилка: неправильний хід користувача");
        }

        console.log(`Поточний рахунок: ${userScore} - ${computerScore}`);
        console.log("----------------------------------");

        roundNumber++;
    }

    if (userScore > computerScore) {
        console.log("Фінальний результат: переміг користувач");
    } else if (computerScore > userScore) {
        console.log("Фінальний результат: переміг комп'ютер");
    } else {
        console.log("Фінальний результат: нічия");
    }

    console.log("----------------------------------");
};

const userMoves = ["камінь", "папір", "ножиці"];

playGame(userMoves);
