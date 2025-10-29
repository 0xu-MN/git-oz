// 배열 요소 읽기와 쓰기
// 배열 요소에 접근할 때는 [] 연산자를 사용합니다. ex) array[]
// 대괄호 왼쪽에는 배열 참조가 있어야 합니다.
// 대괄호 안에는 양의 정수로 평가되는 표현식이 있어야 합니다.

let a = ["world"]; // 요소가 하나 있는 배열
let value = a[0]; // 인덱스 0을 읽습니다.
a[1] = 3.14; // 인덱스 1에 할당됩니다.

console.log(value); // world
console.log(a); // ['world', 3.14]

let i = 2;
a[i] = 3; // 인덱스 2에 3을 할당합니다.
a[i + 1] = "hello"; // 인덱스 3에 "hello" 값이 할당됩니다.

console.log(a); // ['world', 3.14, 3, 'hello']

a[a[i]] = a[0]; // 인덱스 0과 2를 읽은 다음, 인덱스 3에 값을 할당합니다.
console.log(a); // ['world', 3.14, 3, 'world']

let b = [true, false]; // 이 배열은 인덱스 0과 1에 요소가 있습니다.
console.log(b[2]); // undefined: 이 인덱스에는 요소가 없습니다.
console.log(b[-1]); // undefined: 대괄호 안에는 양의 정수로 평가되는 표현식이 있어야 합니다.

// 3. 성긴 배열
// 성긴 배열은 인덱스가 연속적이지 않은 배열입니다.
// 일반적으로 배열의 length 프로퍼티는 배열에 포함된 요소의 갯수입니다.
// 하지만 성긴 배열의 경우, length 프로퍼티의 값이 요소 갯수보다 큽니다.

let c = new Array(5); // 요소는 없지만, 배열의 길이가 5인 배열. c.length는 5이다.
a = []; // 요소가 없고, length가 0인 배열
a[1000] = 0; // 요소는 하나를 추가하지만, 길이는 1001로 만드는 할당 => a[1000=== a.lenght-1]:a의 lenght의(1000) -1이라는 의미

let a1 = [,]; // 이 배열은 요소가 없고, 길이는 1이다. =>콤마 뒤에 없는 내역은 카운트 하지않기때문에 배열의 길이가 1임
let a2 = [undefined]; // 이 배열에는 undefined 요소가 하나 있습니다.

console.log("========== a1 조회 ==========");
console.log(a1); // [empty]
console.log(a1.length); // 1

console.log("========== a2 조회 ==========");
console.log(a2); // [undefined]
console.log(a2.length); // 1

// 배열 길이
// [].length => 배열의 길이는 0이다. 왜냐하면 배열 안에 요소가 없기 때문입니다.
// ["a", "b", "c"].length => 배열의 길이는 3이다. 가장 큰 인덱스는 2이고, 길이는 3입니다.

let test = [1, 2, 3, 4, 5]; // test 배열의 길이는 5입니다.

test.length = 3;  //length를 3으로 할당함.
console.log(test); // [1, 2, 3]: test는 이제 [1, 2, 3] 입니다.

test.length = 0;
console.log(test); // []: 요소 전체를 삭제합니다. test는 [] 입니다.

// 빈 배열: 빈 배열은 길이가 0인 배열입니다. 요소가 존재할 슬롯(공간) 자체가 전혀 없습니다.
// 성긴 배열에서의 empty: 요소가 비어있는 슬롯은 배열이 생성될 때 쉼표(,)를 사용하여 슬롯(공간)을 건너뛴 경우에 발생합니다.
//                    슬롯 자체는 존재하지만, 해당 슬롯에 어떤 값도 할당된 적이 없습니다.

// 4. 배열 요소 추가와 삭제
let d = []; // 빈 배열로 시작합니다.
d[0] = "zero"; // 요소를 추가합니다. =>0번째 인덱스에' zero'라는 문자열을 넣은 것임
d[1] = "one"; // 요소를 추가합니다. =>

let e = []; // 빈 배열로 시작합니다.
e.push("zero"); // 배열 마지막에 값을 추가합니다. e = ["zero"]
e.push("one", "two"); // 값을 두 개 더 추가합니다. e = ["zero", "one", "two"]

// push()는 e[e.length]에 값을 할당하는 것과 같습니다.


// 배열 순회
let letters = [..."HELLO, WORLD!"];   //hell와 world사이에 있는 띄어쓰기(공백)도 문자로 인식하고 범위를 잡음.
console.log(letters);

let string = "";
for (let letter of letters) {      //for-of 구문은 이터러블이 가능한 문자열을 사용 할 수있으니까
    string += letter;
}
console.log(string); // HELLO, WORLD!

let everyother = "";
for (let [index, letter] of letters.entries()) {
    if (index % 2 === 0) everyother += letter;
}
console.log(everyother); // HLO OL!


//<forEach()>
// forEach()도 배열을 순회하는 좋은 방법 중 하나입니다.
// 이 메서드는 for 루프의 변형이 아니라 배열 순회를 함수형으로 바꾼 배열 메서드입니다.
// forEach()는 전달받은 함수를 각 배열 요소에서 호출합니다.

let uppercase = "";
let greetings = [..."hello, world!"];

greetings.forEach((greeting, index) => {   //for(반복)each(각각)=>각각을 순회를 가능하게 하는 함수다 
                                           // greetings.forEach((greeting, index) 분해해서 분석해보기
                                           // greettings =>배열로 평가되는 녀석을 .for each문으로 쓸수있다는 것
                                           //.foreach => foreach를 사용했을 때는 함수를 넣어(본 예제에서는 콜백함수 사용) 각각의 요소(greeting)하나하나를 쓸것인가,
                                           //그리고 그 두번째 (greeting, index)에서 index는 해당되는 요소의 인덱스 번호를 부여받는다.
                                           //따라서 for each 구문은 요소 각각을 한번에 순회한다 라는 의미.
    // 화살표 함수 문법을 사용했습니다. (함수 파트에서 배워볼 예정)
    uppercase += greeting.toUpperCase();
    console.log(greeting, index);
});
console.log(uppercase); // HELLO, WORLD!

let animals = ["호랑이", "사자", "악어", "곰", "펭귄", "늑대", "여우", "코알라", "캥거루"];
// forEach 메서드의 첫 번째 인자에 함수를 선언한다.
// => 선언한 함수의 첫 번째 요소에는 반복시킬 배열의 요소를 어떤 식별자로 활용할 것인지?,
// 두 번째 요소는 첫 번째 인자 값의 인덱스 번호를 기입한다.
animals.forEach((animal, index) => {
    console.log(animal, index);
});

// forEach()는 배열을 순서대로 순회하며 배열 인덱스를 함수의 두 번째 인자로 전달합니다.
// for-of 루프와 달리 forEach()는 성긴 배열을 인식하고,
// 존재하지 않는 요소에 대해서는 함수를 호출하지 않습니다.

let test1 = [1, 2, 3];
delete test1[1];    // test1의 숫자 1이 delete된다는 것이 아니라 test1의 인덱스1 요소를 delete한다는 것.

console.log("delete 메서드가 동작한 직후, test1: ", test1); // [1, empty, 3] => 인덱스 1번 요소를 삭제했으므로, 2의 자리가 empty로 출력
                                                       // 이게 성긴배열을 인식하기 때문에 인덱스1번 위치가 값이 없음을 인식하여 바로 건너뛰고 3을 출력한 것,
console.log("test1 배열의 길이: ", test1.length); // 3

test1.forEach((item) => {
    console.log(item); // 1 그리고 3만 출력
});

for (let item of test1) {
    console.log(item); // 1, undefined, 3 출력 =>  for-of를 사용하면 성긴배열을 인식하는것이 아니기 때문에,인덱스 1번(숫자2)를 건너뛰는 것이 아니라,
                       // foreach와 다르게 값이 없음으로 인식하여 undefined로 출력시킴.
}

let test2 = [1, 2, 3];
test2[1] = undefined;   //이번에는 test2의 인덱스1번을 undefined로 재할당(=치환) 하겠다.

console.log("test2", test2); // [1, undefined, 3]
console.log("test2 배열의 길이: ", test2.length); // 3
test2.forEach((item) => {
    console.log(item); // 1, undefined, 3
});