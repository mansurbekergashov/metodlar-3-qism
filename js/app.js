// Oson masalalar (5 ta)

//// 1. Ismni katta harfga aylantirish (Create)

// function capitalizeName(name) {
//     let a = "salom, ";
//     name = name.trim();
//     return a.concat(name).toUpperCase();

// }
// console.log(capitalizeName("alI"));





//// 2. Massivga yangi meva qo‘shish (Create)

// function addFruit(fruits, newFruit) {


//     if (!fruits.includes(newFruit)) {
//         fruits.push(newFruit);
//     }
//     return fruits;
// }

// fruits = ["olma", "banan"];
// newFruit = "ananas";
// console.log(addFruit(fruits, newFruit));



//// 3. Matn uzunligini o‘qish (Read)

// function countLetters(text) {
//     text = text.replaceAll(" ", "");
//     text = text.trim().length;

//     return `${text} ta harf bor`;
// }
// let text = "salom      dunyo    ";
// console.log(countLetters(text));




//// 4. Massivdagi birinchi elementni yangilash (Update)

// function updateFirstItem(items, newItem) {
//     items.splice(0, 1, newItem);
//     return items;
// }

// let items = [1, 2, 3, 4, 5]

// console.log(updateFirstItem(items, 77));




//// 5. Oxirgi so‘zni o‘chirish (Delete)

// function removeLastWord(sentence) {
//     sentence = sentence.split(" ");
//     sentence.pop();

//     return sentence.join(" ");
// }
// let sent = "Men dars qilyapman"
// console.log(removeLastWord(sent));

//---------------------------------------------------------------------------------------



// O‘rtacha masalalar (10 ta)


//// 6. So‘zlar ro‘yxatini yaratish (Create)

// function createWordList(sentence) {

//     sentence = sentence.split(" ").filter((word) => {
//         return word.length > 3;
//     }).map((word) =>
//         word.toUpperCase());

//     return sentence;
// }

// console.log(createWordList("Men kichik dars o'qiyman"));





//// 7. Massivga noyob element qo‘shish (Create)

// function addUniqueItem(items, newItem) {
//     if (!items.includes(newItem)) {
//         items.push(newItem)
//     }
//     return items;

// }

// items = ["olma", "banan"]
// console.log(addUniqueItem(items, "uzum"));





//// 8. Eng uzun so‘zni topish (Read)

// function findLongestWord(sentence) {
//     let words = sentence.split(" ");
//     let longestWord = words.reduce((longest, current) => {
//         if (current.length > longest.length) {
//             return current;
//         } else {
//             return longest;
//         }

//     });
//     return longestWord;

// }

// console.log(findLongestWord("Salom kichik dunyo"));







//// 9. Massivdagi barcha elementlarni o‘qish (Read)

// function listItemsWithIndex(items) {
//     let index = 0;
//     items.map((item) => {
//         return `Indeks ${index++}: ${item}`;
//     });
//     return items.join("\n");

// }
// let fruits2 = ["olma", "banan", "anor"]
// console.log(listItemsWithIndex(fruits2));





//// 10. So‘zni almashtirish (Update)

// function replaceWord(sentence, oldWord, newWord) {

//     let words = sentence.split(" ");
//     words = words.map((word) => {
//         if (word === oldWord) {
//             return newWord;
//         }
//         return word;
//     });
//     return words.join(" ");
// }

// console.log(replaceWord("Men dars qilyapman", "dars", "uy"));








//// 11. Massivdagi elementni yangilash (Update)

// function updateItemByIndex(items, index, newItem) {
//     items.splice(index, 1, newItem);
//     return items;
// }
// let items2 = ["olma", "banan", "uzum", "ananas"];
// console.log(updateItemByIndex(items2, 2, "nok"));







//// 12. So‘zlar sonini kamaytirish (Delete)

// function removeShortWords(sentence) {
//     sentence = sentence.split(" ");
//     sentence = sentence.filter((sentence) => {
//         if (sentence.length >= 3) {
//             return sentence;

//         }

//     });
//     return sentence.join(" ");

// }
// console.log(removeShortWords("Men va u dars qilyapmiz"));







//// 13. Massivdan takrorlanuvchi elementlarni o‘chirish (Delete)

// function removeDuplicates(items) {
//     items = items.filter((item, index) => {
//         return items.indexOf(item) === index;
//     });

//     return items;

// }

// console.log(removeDuplicates(["olma", "banan", "olma", "anor"]));






//// 14. So‘zlarni teskari tartibda qaytarish (Update)

function reverseWords(sentence) {


    sentence = sentence.split(" ");
    sentence.reverse((sent) => {
        return sent;
    });

    return sentence.join(" ");

}
console.log(reverseWords("Men dars qilyapman"));





//// 15. Massivdagi eng kichik elementni topish (Read)

function findSmallestItem(items) {
    let minNumber = items.reduce((min, num) => {
        if (min < num) {
            return min;

        }
        else {
            return num;
        }
    })

    return "Eng kichik son: " + minNumber;
};

console.log(findSmallestItem([5, 2, 8, 45, 9]));







// Qiyin masalalar (15 ta)

//// 16. Harf qo‘shib yangi gap yaratish (Create)

function addLetterToWords(sentence, letter) {
    sentence = sentence.split(" ");
    sentence = sentence.map((sent) => {
        return sent + letter;
    });

    return sentence.join(" ");
};

console.log(addLetterToWords("Men dars qilaman", "a"));
