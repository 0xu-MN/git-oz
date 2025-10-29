//- 사용자 점수(`score`)를 기준으로 아래 조건에 따라 학점을 출력하는 코드를 작성하세요.
//- 조건문(`if`, `else if`, `else`)을 사용합니다.

//| 점수 범위 | 출력할 학점 |
//| --- | --- |
//| 90 이상 | A학점 |
//| 80 이상 | B학점 |
//| 70 이상 | C학점 |
//| 60 이상 | D학점 |
//| 60 미만 | F학점 |


let score = 83;
let grade;

if (score >= 90) {
    grade = "A학점";
} else if (score >= 80) {
    grade = "B학점";
} else if (score >= 70) {
    grade = "C학점";
} else if (score >= 60) {
    grade = "D학점";
} else {
    grade = "F학점";
}

console.log(`${score}점은 ${grade}입니다.`);