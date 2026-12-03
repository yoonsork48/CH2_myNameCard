// 5번 문제. 요금 규칙을 함수로 나누기

// 호이스팅 확인
console.log(`호이스팅 확인: ${getBaseFee(17)}원`);

// 기본 요금 계산 - 함수 선언문
function getBaseFee(age) {
  if (Number.isNaN(age)) {
    return null;
  }

  if (age <= 19) {
    return 40000;
  } else if (age < 65) {
    return 60000;
  } else {
    return 30000;
  }
}
