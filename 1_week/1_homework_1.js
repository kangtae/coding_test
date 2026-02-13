/* 소수 구하기 */

const input = 20;

function find_prime_list_under_number(number) {
  // 이 부분을 채워보세요!
	let array = [];
	for(let i = 2; i <= number; i++){
		let isPrime = true;
		for (const j of array) {
			if(j * j <= i && i%j === 0){
				isPrime = false;
				break;
			}
		}
		if(isPrime) array.push(i)
	}
	
	
  return array;
}

const result = find_prime_list_under_number(input);
console.log(result);
