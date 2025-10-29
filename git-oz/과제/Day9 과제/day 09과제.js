// ### 문제 1: 객체 생성 (`리터럴`)

// 아래 조건에 맞는 사용자 정보를 담은 객체 `user`를 **객체 리터럴**을 사용하여 만들어보세요.
// ****

// ### 요구사항:

// - 이름: `"Alice"`
// - 나이: `25`
// - 이메일: `"alice@example.com"`
// - 주소: 객체 형태로 포함
//     - 도시: `"Seoul"`
//     - 우편번호: "12345"`

// 여기에 작성
let user = {
    name : "Alice" ,
    age : 25 ,
    email :"alice@example.com",
    adress : {
        city: "seoul",
        code: "12345",

    },

};

console.log("user:", user);


// ### 문제 2: 객체 복사

// `user` 객체를 복사한 새 객체 `userCopy`를 만들어보세요. 단, 다음을 지켜야 합니다.

// - `user`의 모든 프로퍼티를 복사
// - 복사 후 `userCopy.name`을 `"Bob"`으로 바꿔도 `user.name`에는 영향이 없어야 함

// Object.assign() 또는 스프레드 연산자를 사용해 보세요.

//1.Object.assign() 사용


 
let userCopy = Object.assign({},user);
userCopy.name = "Bob";
 
console.log(user.name);
console.log(userCopy.name);


//2.스프레드 연산자 사용
let userCopy2 = {...user};
userCopy2.name = "Bob";

console.log(user.name);
console.log(userCopy2.name);



// ### 문제 3: 객체 직렬화 & 역직렬화

// 1. `userCopy` 객체를 `JSON.stringify()`로 직렬화하여 문자열로 저장
let str = JSON.stringify(userCopy);
console.log(str);


// 2. 다시 그 문자열을 `JSON.parse()`로 파싱하여 새 객체로 되돌리세요
let par =JSON.parse(str);
console.log(par);

// 3. 원래 객체와 새로 파싱된 객체의 내용을 비교해보세요

console.log(userCopy===par);