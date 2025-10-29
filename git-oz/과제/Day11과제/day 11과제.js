### 👨🏻‍🏫 문제 1: forEach()와 map()의 차이 이해

다음 배열 `data`에 대해 두 가지 연산을 수행합니다. 두 코드의 실행 결과와, 
특히 `forEach()`가 새 배열을 반환하지 않고 원본 배열을 수정하는 경우를 설명하세요.

let data = [10, 20, 30];
let mapResult = [];
let forEachResult = [];

// A. map() 사용
mapResult = data.map(item => item * 2);  //[20,40,60]

// B. forEach()를 사용하여 '새 배열'을 생성하려 시도
data.forEach(item => {
    forEachResult.push(item * 2);
});

console.log("===== 문제 1 결과 예측 =====");

console.log("1) mapResult:", /* 예측 */); //[20,40,60]
console.log("2) forEachResult:", /* 예측 */); // [20,40,60]

// 3) map()과 forEach()의 주요 차이점은 무엇인가요? (반환값, 원본 배열 수정 여부)
// 답변: map()은 각 배열의 요소를 호출해 새로운 배열을 반환하고, 
//      forEach()는 각 요소를 순회하면서 호출하여 원본데이터를 바꾸게 된다






### 👨🏻‍🏫 문제 2: filter()와 find()의 동작 방식 비교

다음 배열에서 조건(x > 10)을 만족하는 요소를 찾을 때, `filter()`와 `find()`가 반환하는 값의 차이를 설명하세요.

let nums = [5, 12, 8, 15, 20];

let filtered = nums.filter(x => x > 10);
let found = nums.find(x => x > 10);

console.log("===== 문제 2 결과 예측 =====");

console.log("1) filtered:", /* 예측 */);  //[12, 15, 20] =>10보다 큰 수는 모두 찾기때문에 3개의 값이 나온다. 


console.log("2) found:", /* 예측 */);  //[12] =>find는 먼저 참인값을 찾는 순간 순회를 멈추기 때문에 가장 첫번째 10보다 큰수인 요소 12에서 멈춘다. 
// 이유:

// 3) find()가 filter()와 달리 '순회를 멈추는 시점'은 언제인가요?
// 답변:





### 👨🏻‍🏫 문제 3: every(), some() 및 성긴 배열 (Sparse Array) 처리

다음 성긴 배열을 순회할 때, `forEach()`, `every()`, `some()`의 동작을 비교하고 결과를 예측하세요.

let sparseArray = [1, , 3]; // 인덱스 1은 빈 슬롯 (empty slot)

let forEachCount = 0;
sparseArray.forEach((item) => {
    forEachCount++;
});

let everyResult = sparseArray.every(item => item !== undefined); 
// every()는 모든 요소가 undefined가 아닐 때만 true를 반환?

let someResult = sparseArray.some(item => item === undefined);
// some()은 undefined인 요소가 하나라도 있으면 true를 반환?

console.log("===== 문제 3 결과 예측 =====");

console.log("1) forEachCount:", /* 예측 */); // 2
// 이유: 1번 인덱스가 아무것도 없기 때문에 forEach가 0번 인덱스와 2번인덱스만 순회하기 때문에 2번 카운트 된다. 

console.log("2) everyResult:", /* 예측 */);  // true
// 이유: every()은 빈 슬롯을 건너뚜고 1과 3 모두 undifined가 아니기 때문에 true

console.log("3) someResult:", /* 예측 */);   //false
// 이유: some()도 빈 슬롯을 건너뛰고 1과 3만 체크하고 모두 undefined가 아니기 때문에 





