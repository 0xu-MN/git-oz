// ### 👨🏻‍🏫 문제 1: 배열 생성 및 길이 확인 (성긴 배열)

// 다음 코드를 실행했을 때, 각 배열의 **길이**와 배열의 **세 번째 요소**(`[2]`)의 값을 예측하고 이유를 설명하세요.
let sparse1 = [1, , , 4]; 
let sparse2 = [, ,]; 

console.log("===== 문제 1 결과 예측 =====");

// 1. sparse1
console.log("1) sparse1의 길이:", /* 예측 */); //4개 =>인덱스 0번과 인덱스 3번위치에 값이 있기 때문에
console.log("2) sparse1[2]의 값:", /* 예측 */); // empty =>[1,empty,empty,4]


// 2. sparse2
console.log("3) sparse2의 길이:", /* 예측 */);  //2개 => 마지막 쉼표 뒤에 요소가 없으면 카운트가 안되기 때문에
console.log("4) sparse2[2]의 값:", /* 예측 */); //empty =>[empty,empty,empty]




// ### 👨🏻‍🏫 문제 2: 배열 생성자 차이점 이해

// `Array()` 생성자와 `Array.of()` 팩토리 메서드의 차이를 확인하는 문제입니다. 다음 코드의 실행 결과를 예측하고 그 이유를 설명하세요.
let result1 = new Array(3);     // Array()에 숫자 인자 하나만 전달
let result2 = Array.of(3);      // Array.of()에 숫자 인자 하나만 전달
let result3 = new Array("3");   // Array()에 문자열 인자 하나만 전달

console.log("===== 문제 2 결과 예측 =====");

console.log("1) result1:", /* 예측 */);  //legnth가 3인 배열

console.log("2) result2:", /* 예측 */); //요소 값은 숫자 3이며, 배열의 길이는 1

console.log("3) result3:", /* 예측 */); 2 // "3"이 출력되며, 배열 길이는 1





### 👨🏻‍🏫 문제 3: Array.from() 활용

다음 문자열을 `Array.from()` 메서드를 사용하여 변환하세요. 두 번째 인자로 매핑 함수를 전달하여, 새 배열의 각 요소가 **"문자열_인덱스"** 형태가 되도록 만드세요.

**원본 문자열:** `"Array"`

let str = "Array";

// Array.from()을 사용하여 요구사항에 맞는 배열 arrResult를 생성하세요.
let arrResult = Array.from(str,function(char,index){
    return char + index;
});

console.log(arrResult); 
