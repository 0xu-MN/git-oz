// 반복문

// 앞서 조건문을 이해하기 위해 자바스크립트 인터프리터가 소스 코드를 따라 분기하는 경로를 따라간다 언급했습니다.
// 반복문 경로를 자기 자신 쪽으로 구부려 코드 일부를 반복하는 문이며 루프라고 하기도 합니다.
// 자바스크립트에는 while, do-while, for, for-of(변형인 for-await), for-in 다섯 가지 루프가 있습니다.

// 1. while
// if 문이 자바스크립트의 기본 조건문인 것과 마찬가지로, while 문은 자바스크립트의 기본 루프입니다.

while (expression) {
    statement;
}

// while 문을 실행하면 인터프리터는 먼저 expression을 평가합니다.
// 표현식의 값이 false 같은 값이면 인터프리터는 루프 바디를 건너뛰고 다음 문으로 이동합니다.

// 반면, expression이 true 같은 값이면 인터프리터는 statement를 실행하고,
// 루프 맨 위로 올라가 expression을 평가하길 반복합니다.
// 달리 말하지면 인터프리터는 expression이 true 같은 값인 동안(while) statement를 반복적으로 실행한다고 할 수 있습니다.
// while(true)로 설정하면, 무한 루프를 만들 수 있습니다. => 단, 자바스크립트에서는 정확히 같은 동작을 무한 반복하길 원하지는 않습니다.

let count = 0;

while (count < 10) {
    console.log("현재 count 값: ", count);
    count++; //count = count +1 의 약자, 0=0+1로 이해하면 안돼! 
}//=>0부터 9까지 출력됨


// 위 예제에서 count 변수는 0으로 시작하고 루프 바디를 실행할 때마다 1씩 증가하는 로직입니다.
// 루프를 10회 실행하면 count가 더 이상 10보다 작지 않으므로 표현식은 false로 바뀌고,
// 인터프리터는 while 문을 끝내고 프로그램 다음 문으로 이동합니다.
// 만약 반대로, 아래처럼 움직일떄:
// while (count < 10){
//  count++;
//  console.log("현재 count 값: ", count);
// } =>이렇게 하면 let count값에  +1로 시작함(1을 더하고 출력하는 개념), 따라서 1부터 10까지 출력됨.

// 2. do-while
// do-while 루프는 while 루프와 비슷하지만, 루프 표현식이 루프 맨 위가 아니라 맨 아래에서 평가된다는 점이 다릅니다.
// 따라서 루프 바디는 항상 최소 한 번은 실행됩니다.

do statement;
while (expression);

// do-while 루프는 while에 비해 자주 사용되지는 않습니다.
// 사실 루프 바디를 최소 한 번은 실행해야 하는 상황이 그리 많지는 않기 때문입니다.

function printArray(array) {
    let i = 0;
    let len = array.length;

    if (len === 0) {
        console.log("빈 배열입니다.");
    } else {
        do {
            console.log(array[i]);
        } while (++i < len);
    }
}

// [참고]
// do-while 루프와 일반적인 while 루프 문법에는 두 가지 차이가 있습니다.
// 첫 벉째로 do-while 루프는 루프 시작을 알리는 do 키워드와 루프의 끝을 알리고 조건을 평가하는 while 키워드가 모두 있어야 한다는 점입니다.
// 두 번째는 do-while 루프는 반드시 항상 세미콜론으로 끝나야 한다. 대신, while 루프는 루프 바디를 중괄호로 감싼 경우에는 세미콜론이 필요하지 않다.


// *************************//

// 3. for
// for 문은 자바스크립트의 대표적인 반복문

for (initialize; test; increment) {
    statement;
}

// initialize, test, increment는 세미콜론으로 구분하며,
// 각각 루프 변수의 초기화(초기값을 설정), 테스트, 증감(initialize에 대한 증감을 담당하는 역할)을 담당합니다.
// 이 요소들은 루프의 첫 번째 행에 모음으로써 for 루프가 무엇을 하는지 이해하기 쉽고,
// 루프 변수의 초기화나 증감을 잊어버리는 실수를 방지할 수 있다는 편리함이 있습니다.
// while 문과 비교를 해보겠습니다.

// initialize;
// while (test) {
//     statement;
//     increment;
// }
let count = 0;  // while구문에서는 이 부분은 initialize에 해당 ->for 구문에서는 initialize로 동일하게 들어감

while (count < 10) {        //for구문에서 test부분에는 count<10 이부분이 들어감
    console.log("현재 count 값: ", count);   //이부분이 statement부분
    count++;     //이 부분이 increment->for구문에서도 동일하게 increment로 동일하게 들어감
}

// for (initialize; test; increment) {
//     statement;
// }
for (let count = 0; count < 10; count++) {
    console.log("현재 count 값: ", count);
}

//while문은 한번에 읽기 어려워 for문이 좀더 직관적이고 잘 읽기때문에 더 많이 사용함.

// 4. for-of
// for-of는 ES6에서 정의한 새 반복문입니다.
// 이 루프는 for 키워드를 사용하긴 하지만 일반적인 for 루프와는 완전히 다릅니다.
// for-of는 이터러블(iterable: 반복 가능한) 객체(Object)에서 동작합니다.
// 보통 배열과 문자열이 이에 속합니다.

// 위 설명이 이해가 안된다! => for-of는 배열과 문자열에서 사용하는 반복문이다.

let data = [1, 2, 3, 4, 5, 6, 7, 8, 9];   // 이 데이터의 legth는 9
let sum = 0;    // sum에 0을 넣어서 구하는 이유 : 0을 안넣으면 undefined로 읽힘 0을 넣어서 강제로 none을 출력하게 만드는것임.

for (let element of data) {   //of data앞에 1부터 9까지의 숫자가 뱅글뱅글 돌아감(즉 배열의 요소가 순회해서 각각의 자리로 들어온다는 의미 -> 이게 iterable/반복 가능한 이 부분에 해당이 되는 것) ,
                              // 그런데 숫자를 고정값으로 받을 수없음 그래서 고정값으로 받기 위해서 'let'이라는 변수를 쓰고 그 이름을 element로 하겠다고 지정하는 것임. =>여기가 statement가 됨
    // statement;
    console.log("element: ", element);
    sum += element;
    // sum = sum + element;의 축약형 => 위의 element(요소)를 다 더해라! 라는 의미, 이런건 한달 수익이 얼마일까 같은 로직을 구성하고자 할때 사용함.
}
console.log(sum); // 45

// 코드만 보면 일반적인 for 루프와 비슷해보입니다.
// for 루프에서는 for 키워드를 쓰고, 그 뒤에 이 루프가 하는 일을 괄호로 묶어 한 행에 모두 표현한다 했습니다.
// for-of에서도 마찬가지로 괄호 안에는 변수 선언(이미 선언된 변수의 경우에는 그 이름)이 있고, of 키워드가 있고,
// 그 뒤에는 data처럼 이터러블 객체(배열, 문자열)로 평가되는 표현식이 있습니다.
// 다른 루프와 마찬가지로 for-of 루프 바디는 괄호 뒤에 있으며 일반적으로 중괄호로 감싼다.

// 위 코드에서 루프 바디는 data 배열의 각 요소에 대해 한 번씩 실행됩니다.
// 루프 바디를 실행하기 전, 배열의 다음 요소가 element 변수에 할당됩니다.
// 배열 요소의 경우, 첫 번째에서 시작해 마지막으로 순회합니다.
// 배열은 '동적'으로 순회하기 때문에 즉, 반복 중간에 배열 자체에 변화가 발생한다면 반복 결과가 바뀔 수도 있으니
// 이 점은 유의하셔야 합니다.

// for-of와 참조 타입의 객체
// 참조 타입의 객체는 기본적으로 이터러블이 아닙니다.
// 일반적인 객체에 for-of를 사용하려 한다면 런타임에 TypeError가 발생합니다.

let obj = {
    x: 1,
    y: 2,
    z: 3,
};

// for (let element of obj) {
// statement
// console.log("element: ", element); // Uncaught TypeError: obj is not iterable
// }

// 참조 타입의 객체의 프로퍼티를 순회하고 싶다면, for-in 루프를 사용하거나 Object.keys() 메서드를(keys값만 추출하는 method임) 사용하여
// 키 값으로 이루어진 배열을 반환받아 해당 배열을 통해 for-of를 사용해야 합니다.

// [참고] 키를 순회하는 것은 동적이지 않습니다.
// Object.keys()는 객체의 프로퍼티 이름으로 이루어진 배열을 반환하며 배열은 for-of 루프를 사용할 수 있는 이터러블 객체이잖아요?

let total =0;

for(let element of object.keys(obj)) {.  //statement
    console.log("obj[element]: ", obj[element]);   //객체의 대괄호 표기법을 사용
    total = total + obj[element];
}

console.log(total);

// 키는 문자열 또는 심벌이기 때문에 Object.keys() 메서드를 통해 키 값으로 이루어진 배열의 모든 요소는 String 입니다.
// console.log(Object.keys(obj)); // ['x', 'y', 'z']

let total1 = 0;
let total2 = 0;

for (let element of Object.keys(obj)) {
    // obj.x === obj["x"];
    // obj.y === obj["y"];
    // obj.z === obj["z"];

    // statement
    // 객체의 대괄호 표기법을 사용
    console.log("element: ", element); // "x" or "y" or "z"
    console.log("obj[element]: ", obj[element]); // 1 or 2 or 3
    // console.log("obj.element: ", obj.element); // undefined =>문자열로 element를 넣으면 문자열은 없기 때문에 undefined라고 나옴

    total1 = total1 + obj[element];
}
console.log(total1); // 6

for (let value of Object.values(obj)) {
    total2 = total2 + value;
}
console.log(total2); // 6

// 객체 프로퍼티의 키와 값이 모두 필요하다면, Object.entries()와 분해 할당[key,value]을 통해 for-of도 사용할 수 있습니다.
for (let [key, value] of Object.entries(obj)) {    //[ket, value]분해할당으로 입력할시에는 상시 대괄호[]가 필요함. 
                                                   // []없이 key, value로만 입력할 시에는 두개의 배열로 인식하여 요소의 순회가 누가 받을지 몰라서 안됨.
                                                   // 그래서 하나의 요소 element형태로 보내야함
    // statement
    console.log(Object.entries(obj)); 
      //const arr = [
      // ["x", 1], 
      // ["y", 2], 
      // ["z", 3]
      // ];  => 배열의 배열로 이중배열로 있는 느낌 => 이때, consol.log(arrr[0]); ["x", 1]이 출력됨 대괄호를 빼고 나오는게 아니라 그 자체로 출력되는 것임. 
      //                                      이렇게 출력되는 값이 for (let [key, value] of Object.entries(obj))에서 [key, value]로 들어가게 되는거임.
    // console.log(element); // ['x', 1] or ["y", 2] or ["z", 3]
    console.log("key: ", key, "value: ", value);
}

// 5. for-in
// for-in 루프는 of 키워드가 in으로 바뀐 점을 제외하면 for-of 루프와 거의 비슷합니다.
// for-of 루프는 of 다음에 이터러블 객체가 와야 하지만, for-in 루프는 in 다음에 어떤 객체든 쓸 수 있습니다.

// for (variable in object) {
//     statement;
// }

// variable에는 일반적으로 변수 이름이 들어가지만 for-of와 마찬가지로 변수 선언이 될 수도 있고
// 할당 표현식에서 왼쪽에 올 수 있는 것은 무엇이든 가능합니다.
// object는 객체로 평가되는 표현식입니다.
// 다른 문과 마찬가지로 statement는 루프 바디 구실을 하는 문 또는 문 블록입니다.

let object = {
    user1: "김아무개",
    user2: "이아무개",
    user3: "박아무개",
};

for (let property in object) {
    // statement
    // object의 프로퍼티 이름을 변수 property에 할당합니다.
    console.log(property); // user1 or user2 or user3
    console.log(object[property]); // 각 프로퍼티 값을 출력합니다. object.property로는 절대로 쓰면 안됨.
     //객체는 키로 찾는 것. object.property로 작성을 하면 let object에 있는 property를 찾는것임
     //정리하면,object의 프로퍼티라는 키로 존재하지 않기때문에 출력이 안되고 대괄호를 사용하여 출력이 되는것임 =>대괄호표기법의 정의
}

// 자바스크립트 인터프리터는 for-in 문을 실행할 때 첫 번째로 object 표현식을 평가합니다.
// 그 표현식이 null이나 undefined로 평가되면 인터프리터는 루프를 건너뛰고 다음 문으로 이동합니다.

// 제가 직전 강의에서 for-of는 배열에서, for-in 객체에서 사용한다고 말씀드렸는데요.
// 이렇게 딱 잘라 말씀드린 이유는 해당 루프들은 위 경우에 많이 사용되기 때문입니다.