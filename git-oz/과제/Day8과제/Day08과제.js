// ### 👨🏻‍🏫 문제 3: 1부터 10까지 숫자 출력 (`for` 문)

// - `for` 문을 사용하여 1부터 10까지 숫자를 출력하는 코드를 작성하세요.

for (let count = 1; count <=10; count++){
    console.log(count);
}



// ### 문제 4: 배열 요소 출력 (`for-of` 문)

// - 아래와 같은 음식 배열이 주어졌을 때, `for-of` 문을 사용하여 각 음식을 한 줄씩 출력하세요.


let foods = ["떡볶이", "김밥", "치킨"];

for (let food of foods) {
  console.log(food);
}

// ### 👨🏻‍🏫 문제 5: 객체 속성 탐색 (`for-in` 문)

// - 아래와 같은 객체가 있을 때, `for-in` 문을 사용하여 각 **키와 값**을 아래 형식대로 출력하세요.

let user = {
  name: "홍길동",
  age: 28,
  job: "개발자"
};

for (let key in user) {
    console.log(key,":", user[key]);
    
}


