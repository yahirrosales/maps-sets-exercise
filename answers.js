//Qestion 1
//Set(4) {1, 2, 3, 4}

//Question 2
//"ref"

//Question 3
// Map(2) {
// [1,2,3] => true,
// [1,2,3] => false
// }

function hasDuplicate(arr){
    return new Set(arr).size !== arr.length;
}

function vowelCount(str){
    const vowels = "aeiou";
    
    return str
    .toLowerCase()
    .split("")
    .reduce((acc, char) => {

        if(vowels.includes(char)){
            if(acc.has(char)){
                acc.set(char, acc.get(char) + 1);
            } else {
                acc.set(char, 1);
            }
        }
        return acc;
    }, new Map());
}