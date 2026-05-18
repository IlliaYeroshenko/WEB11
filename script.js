console.log("Лабораторна робота 11");
console.log("Основи JavaScript");
console.log("============================");

// =====================================================
// Основне завдання
// =====================================================

//Ініціалізація даних
const users = [
    {
        name: "Олексій",
        age: 20,
        city: "Харків",
        colors: ["червоний", "чорний"],
        isStudent: true,
        grades: [85, 90, 92, 88]
    },
    {
        name: "Марія",
        age: 19,
        city: "Київ",
        colors: ["зелений", "жовтий"],
        isStudent: true,
        grades: [60, 75, 68, 72]
    },
    {
        name: "Іван",
        age: 22,
        city: "Львів",
        colors: ["синій", "білий"],
        isStudent: false,
        grades: [40, 55, 50, 48]
    }
];


//Створення допоміжних функцій

// Функція для розрахунку середнього балу
const getAverage = (gradesArr) => {
    if (gradesArr.length === 0) {
        return 0;
    }

    let sum = 0;

    for (const grade of gradesArr) {
        sum += grade;
    }

    return sum / gradesArr.length;
};

// Функція для визначення академічного статусу
const getStatus = (average) => {
    if (average >= 90) {
        return "Відмінно";
    }

    if (average >= 75) {
        return "Добре";
    }

    if (average >= 60) {
        return "Задовільно";
    }

    return "Незадовільно (Потрібна перездача)";
};

//Обробка масиву користувачів
console.log("=== ЗВІТ ПО СТУДЕНТАХ ===");

for (const user of users) {
    const avgGrade = getAverage(user.grades);
    const status = getStatus(avgGrade);

    const favColors = user.colors.join(", ");
    const studentInfo = user.isStudent ? "Діючий студент" : "Випускник/Гість";

    console.log(`Ім'я: ${user.name} (${user.city})`);
    console.log(`Вік: ${user.age}`);
    console.log(`Статус: ${studentInfo}`);
    console.log(`Улюблені кольори: ${favColors}`);
    console.log(`Середній бал: ${avgGrade.toFixed(1)} - ${status}`);
    console.log("-----------------------------");
}
