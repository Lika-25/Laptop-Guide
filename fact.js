const laptopFacts = [
    "Перший ноутбук виглядав як звичайний кейс для музичних інструментів.",
    "Перший ноутбук був представлений в 1981 році і коштував близько $1800.",
    "Слово 'лептоп' (laptop) походить від терміну 'легкий комп'ютер'.",
    "У 1988 році компанія Apple випустила свій перший ноутбук, названий Macintosh Portable.",
    "Самий дорогий ноутбук у світі коштує більше $1 мільйона і виготовлений з 24-каратного золота.",
    "У 2021 році вперше в історії продажі ноутбуків перевищили продажі стаціонарних комп'ютерів.",
    "Ноутбук IBM ThinkPad 701c (випущений у 1995 році) мав величезний успіх завдяки клавіатурі, яка витягалася з корпусу.",
    "У 1989 році в Японії був запущений перший ноутбук з сенсорним екраном, Fujitsu PoqetPad.",
    "Назва 'нетбук' (netbook) була придумана компанією Intel для позначення дешевих і малих за розмірами ноутбуків.",
    "У 1991 році компанія Toshiba представила перший ноутбук з DVD-приводом.",
    "Ноутбук Acer Aspire One, випущений у 2008 році, був одним з найпопулярніших нетбуків свого часу.",
    "Компанія HP випустила перший ноутбук з сенсорним екраном у 1983 році, HP-150."
];
function showRandomLaptopFact() {
    const randomIndex = Math.floor(Math.random() * laptopFacts.length);
    const randomFact = laptopFacts[randomIndex];
    const factElement = document.getElementById("fact-of-the-day");

    if (factElement) {
        factElement.textContent = randomFact;
    }
}

document.addEventListener("DOMContentLoaded", function(event) {
    showRandomLaptopFact();
});