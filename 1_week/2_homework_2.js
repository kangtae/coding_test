const input = "011110"


function find_count_to_turn_out_to_all_zero_or_all_one(string){
    
    // 연속된 그룹의 개수를 세어야 함
    let groupZero = 0;  // 0으로 이루어진 연속 그룹의 개수
    let groupOne = 0;   // 1로 이루어진 연속 그룹의 개수
    
    let prevChar = null;
    
    for(let char of string){
        // 이전 문자와 다르면 새로운 그룹 시작
        if(prevChar !== char){
            if(char === '0') groupZero++;
            else if(char === '1') groupOne++;
        }
        prevChar = char;
    }
    
    // 더 적은 그룹을 뒤집으면 최소 횟수
    return Math.min(groupZero, groupOne);
}


const result = find_count_to_turn_out_to_all_zero_or_all_one(input)
console.log(result)