// 1. reduce()와 reduceRight()
// reduce()와 reduceRight() 메서드는 제공하는 함수를 사용해 배열 요소를 값 하나로 만듭니다.
// reduce()는 인자를 두 개를 받습니다.
// 첫 번째는 '축소' 동작을 행하는 함수입니다. 이 함수가 하는 일은 어떤 방식으로든 값 두 개를 받아서 하나를 반환하는 겁니다.
// 두 번째 인자는 선택 사항이며, 함수에 전달할 초깃값입니다.

// reduce()에 사용하는 함수는 forEach()와 map()에 사용하는 함수와는 다릅니다.
// 값, 인덱스, 배열 그 자체는 각각 두 번째, 세 번째, 네 번째 인자로 전달됩니다.
// 첫 번째 인자는 여태까지 행한 "축소" 작업의 결과가 할당됩니다.
// 함수를 처음 호출할 때는 그동안 행한 작업이 없으니 reduce()의 두 번째 인자로 전달한 초깃값을 사용합니다.

let nums = [1, 2, 3, 4, 5];

const res = nums.reduce((acc, num, index, arr) => {
    console.log("acc: ", acc); // acc => 0
    console.log("num: ", num); // num => 1, 2, 3, 4, 5
    return acc + num;    //배열을 다 더하는 로직을 짤거다 라고 요청.
                         //reduce는 배열의 어떤 특정 연산을 하나로 만들 때 쓴다
                         //다만 곱셈의 경우 0은 절대 들어가면 안돼!!!
}, 0);
console.log(res); // 15

const res2 = nums.reduce((acc, num) => {
    return acc * num;
}, 1);      //이떄 1대신 0을 찍으면 0으로 반환이 돼! 그래서 주의할것 :)
console.log(res2); // 120

let num2 = [10, 2000, 3, 43, 6];
const res3 = num2.reduce((acc, num) => {  
    if (acc > num) {
        return acc;
    } else {
        return num;
    }
});
console.log(res3); // 2000 => 해당 배열에서 가장 큰 값을 조회

const res4 = num2.reduce((acc, num) => {   //#삼항연산자 : 항이 3개인데 연산을 하는것
    else return num;   //바로 return 값을 받을때 사용
});
console.log("res4: ", res4); // 2000 => 해당 배열에서 가장 큰 값을 조회

const res5 = num2.reduce((acc, num) => (acc > num ? acc : num));  //가장 최소한으로 축약한 식
                                                                  // ? : ture를 의미함 =>너의 값이 참이야? 참이면,
                                                                  // acc : num =>여기로 분류해! 라는 의미 
console.log("res5: ", res5); // 2000 => 해당 배열에서 가장 큰 값을 조회

// reduceRight()는 reduce()와 마찬가지지만, 오른쪽에서 왼쪽으로 진행한다는 점이 다릅니다. (이건 거의거의거의 사용하지는 않음 / 강사님 왈: 나는 한번도 사용해본적이 없다!!)
const letters = ["a", "b", "c", "d"];
const res6 = letters.reduceRight((acc, cur) => acc + cur);
console.log(res6); // dcba



// 2. flat()과 flatMap()을 사용한 배열 평탄화
// flat() 메서드는 기존 배열과 같은 요소로 이루어진 "평탄한 새 배열" 즉, 중첩되지 않은 새 배열을 반환합니다.
// 인자 없이 flat()을 호출하면 한 단계만 평탄화합니다. a라는 원래 배열에 b라는 배열 요소가 있었다면, b는 평탄화되지만
// b 안에서 다시 c 배열이 있었다면, c는 평탄화되지 않습니다.
// 평탄화 레벨을 늘리려면 flat()에 숫자를 인자로 넘겨주면 됩니다.

let arr = [1, [2, 3]];

const res7 = arr.flat();    //let arr = [1, [2, 3]];이건 배열의 배열로 2차원 배열의 모양임 이걸 한단계 낮춰서 1단계로 만들겠다는 의미
console.log(res7); // [1, 2, 3]. =>이걸 하나의 배열구조를 제거하고 한단계의 배열의 구조로 만든다하며 플랫화(평탄화)작업이라 함.

let arr2 = [1, [2, [3, 4]]];   //이번엔 3단계 배열의 구조를 평탄화 작업을 해보자!
const res8 = arr2.flat(1);  //1차원의 배열을 제거해줘!
const res9 = arr2.flat(2);    //2차원의 배열을 제거해줘!!
const res10 = arr2.flat(3);   //3차원의 배열을 제거해줘!!!
const res11 = arr2.flat(4);   //4차원의 배열을 제거해줘!!!!라는 의미
const res12 = arr2.flat();    //배열의 차원을 한단계 낮춰줘 =>현재 3단계의 배열구조를 한단계 낮춰 2단계로 만들어 달라는 뜻

console.log("res8: ", res8); // => [1, 2, [3, 4]]
console.log("res9: ", res9); // => [1, 2, 3, 4]
console.log("res10: ", res10); // => [1, 2, 3, 4]
console.log("res11: ", res11); // => [1, 2, 3, 4]   =>res10과 11은 더이상 걷어낼게 없어서 한단계로 마무리 된거임.
console.log("res12: ", res12); // => [1, 2, [3, 4]] [1,2, Array(2)]

let phrases = ["hello world", "the definitive guide"];
let words = phrases.flatMap((phrase) => phrase.split(" "));  //split은 문자열을 기준으로 쪼개고 배열을 만드는 것!
               // 빈칸을 가지고 쪼개서 배열을 만들어!(=>phrase.split(" ")) 그리고 플랫을 시켜!(=>phdrase.flatMap)
console.log(words);

// let words = phrases.flatMap((phrase) => {
//     console.log("phrase: ", phrase);  // 구동원리 : "hello world" 가 첫번째 요소이기 때문에 가장 먼저 쪼개져서 배열로 구성함 =>["hello", "world"]
//     console.log(phrase.split(" "));   //  그 다음 요소가 "the definitive guide" 이기 때문에 이렇게 두개의 배열로 완성됨 =>["hello", "world"], ['the', 'definitive', 'guide']
                                         // 그리고 ["hello", "world"], ['the', 'definitive', 'guide'] 이걸 가지고 또 새로운 배열로 리턴을 시키는 것 ["hello", "world", 'the', 'definitive', 'guide']
                                         //이처럼, flatMap은 쪼갤수있을 만큼 최대한 쪼개는 것을 의미함.
// });
// console.log(words);


// 3. concat()으로 배열 병합
// concat() 메서드는 기존 배열의 요소를 포함하고 그 뒤에 concat()의 인자를 포함하는 새 배열을 만들어 반환합니다.
// 인자에 배열이 아니라 요소가 들어가 있다면, 그 요소를 추가합니다.
// 하지만 concat()은 배열의 배열을 재귀적으로 평탄화하지는 않습니다.
// concat()은 기존 배열을 수정하지 않습니다. (=원본데이터를 수정하지 않는다.)

let arr3 = [1, 2, 3];

const res13 = arr3.concat(4, 5);   //원본데이터(let arr3 = [1, 2, 3];)에 4와 5를 추가해서 넣겠다(arr3.concat(4, 5))라는 뜻임.
console.log(res13); // [1, 2, 3, 4, 5]

const res14 = arr3.concat([4, 5], [6, 7]);
console.log(res14); // [1, 2, 3, 4, 5, 6, 7]

const res15 = arr3.concat(4, [5, [6, 7]]);     //다차원의 경우 1차원만 플랫이 되고 나머지는 변함없음(=> 이게 재귀적으로 평탄화 하지 않는다는 의미)
console.log(res15); // [1, 2, 3, 4, 5, [6, 7]]

console.log(arr3); // [1, 2, 3]

// 4. 스택과 큐 메서드
// push()와 pop() 메서드는 배열을 스택처럼 다루는 메서드입니다.
// push() 메서드는 배열의 끝에 하나 이상의 새 요소를 추가하고 새 길이를 반환합니다.
// push() 메서드는 concat()과 달리 배열 인자를 평탄화하지 않습니다. :: push => 배열을 그냥 밀어넣고 끝! concat=> 배열을 밀어넣고 평탄화 까지!
// pop() 메서드는 그 반대입니다. 배열의 마지막 요소를 꺼내서 반환하며 배열 길이를 줄입니다. :: push=> 배열을 계속 밀어넣기 pop=>배열 줄이기
// 두 메서드는 모두 기존 배열을 수정합니다.

let stack = []; // stack => [];

stack.push(1, 2); // stack => [1, 2]  :: 1,2를 밀어넣음!
console.log("stack: ", stack); // => [1, 2]
console.log("stack.pop(): ", stack.pop()); // => 2 :: 배열의 마지막 요소를 꺼내서 반환했기 때문에 '2'

// 이 시점의 stack은 => [1]

stack.pop(); // 이 시점의 stack은 => []
console.log("stack: ", stack); // []
console.log("stack.pop(): ", stack.pop()); // undefined

// stack.push(3); // stack => [1, 3]
// stack.pop(); // stack => [1]
// stack.push([4, 5]); // stack => [1, [4, 5]]
// stack.pop(); // stack => [1]
// stack.pop(); // stack => []

// unshift()와 shift() 메서드는 push()와 pop()과 거의 비슷하지만 배열의 마지막이 아니라 앞 부분에서 이루어진다는 것이 다릅니다.
// unshift()는 배열의 시작 부분에 요소를 추가하고, 기존의 배열 요소를 뒤로 밀고 새 길이를 반환합니다.
// shift()는 배열의 첫 번째 요소를 꺼내 반환하고, 기존의 배열 요소를 앞으로 당깁니다.

let queue = []; // queue => []
queue.push(1, 2); // queue => [1, 2]
console.log(queue); // [1, 2]

queue.unshift(100, 200);
console.log(queue); // unshift(300, 400) ==>  [100, 200, 1, 2] <== push(3, 4)

queue.unshift(300, 400);
console.log(queue); // [300, 400, 100, 200, 1, 2]

queue.shift(); // queue => [2], 1을 반환
queue.push(3); // queue => [2, 3]
queue.shift(); // queue => [3], 2를 반환
queue.shift(); // queue => [], 3을 반환