// 1️⃣ 개념 복습 (서술형)


// 1. 자바스크립트는 왜 "동적 언어"라고 불릴까요?
// HTML은 웹 콘텐츠를 정의하고 이를 css로 스타일링을 하면 자바스크립트로 웹사이트의 동작이나 상호작용을 정의하는 개발도구이다.
// 웹 개발에서 자바스크립트는 웹브라우저가 가진 기능을 구동하고 화면을 조작할 수 있다.

// 2. `let`과 `const`의 차이를 설명하고, 각각을 **어떤 상황에서 사용하는 게 좋은지** 예를 들어 설명해보세요.
//let과 const은 변수를 선언하여 데이터의 이름표를 붙여줌으로서 변수의 존재를 알리는 역할을 하며 
// const의 경우 상수를 선언할때 사용하고 값의 재할당을 방지하는 역할을 한다.
// let은 변수를 만들어야할때 사용하고 const는 개인정보 등과 같은 변하면 안되는 값을 지정해야할때 사용한다.
 
// 3. 자바스크립트에서 `null`과 `undefined`는 어떻게 다르며, 각각 **어떤 상황에서 사용**되나요?
//null은 의도적으로 데이터가 없음을 나타내고 undefined는 데이터가 정의 되지 않았을때 나타난다.
//null은 어떤 값이 유효하지 않음을 명시적으로 표현해야할때 사용하며 undefined는 변수를 선언했지만 값을 할당하지 않을때 자동적으로 사용된다.


// 4. 객체와 배열의 차이점을 설명하고, 각각의 **용도 차이**를 간단히 정리해보세요.
// 객체는 속성과 값의 쌍의 형태로 저장되는 집합체이며 프로퍼티로도 표현된다. 
// 배열은 순서가 있는 데이터의 집합체이며, 여러 요소가 나열되어있는 데이터이다.

// ### 2️⃣ 코드 실습 (기본 문법 연습)

// ### ☘️ 문제 1: 나의 정보 저장하기

// - `const`로 `MY_NAME`, `MY_BIRTH_YEAR`를 선언하고 자신의 이름과 출생연도를 저장합니다.

const user = {
    My_name : "홍수민",
    My_Birth_Year : 2000
};

// - `let`으로 `age`를 선언합니다.
let age = 2025 - user.My_Birth_Year;

// - `myProfile`이라는 객체를 만들어, `name`, `birthYear`, `age` 값을 프로퍼티로 저장합니다.
const myProfile = {
    name : user.My_name,
    birthYear : user.My_Birth_Year,
    age : age
};

// - 마지막으로 `console.log(myProfile)`로 결과를 출력합니다.

console.log(myProfile);



// ### ☘️ 문제 2: 좋아하는 것 리스트 만들기

// - `let favoriteFoods` 배열을 만들고, 자신이 좋아하는 음식 3가지를 넣어보세요.
let favoriteFoods = ["연어초밥", "아메리카노", "피자"];

console.log(favoriteFoods);

// - `let favoriteThings` 객체를 생성하고, 다음 속성을 포함하세요:
//     - `hobby`: 문자열 (취미)
//     - `foods`: 위에서 만든 배열
//     - `isStudent`: 불리언 값 (현재 학생인지 여부)
// - 템플릿 리터럴과 `${}` 문법을 사용하여 다음과 같은 문장을 출력하세요:

const favoriteThings = {
    hobby : '드라이브',
    foods : favoriteFoods,
    isStudent : true

};

let truthy = favoriteThings.isStudent

if (favoriteThings.isStudent) { 
    console.log("참입니다. 저는 학생입니다.");
} else {
    console.log("거짓입니다. 저는 학생이 아닙니다.");
}

console.log(`제 취미는 ${favoriteThings.hobby}이고, 좋아하는 음식은 ${favoriteThings.foods.join(', ')}입니다. 현재 학생 여부: ${favoriteThings.isStudent}`);