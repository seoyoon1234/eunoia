async function fetchData() {
  const apiUrl = '/api/data';
  console.log(`API 호출 시작: ${apiUrl}`);

  try {
      const response = await fetch(apiUrl);

    if (!response.ok) {
      const errorBody = await response.text(); 
      throw new Error(`HTTP 오류 발생! 상태: ${response.status}. 메시지: ${errorBody}`);
    }
    const data = await response.json();

    console.log(' 데이터 가져오기 성공:', data);

    return data;

  } catch (error) {

    console.error('데이터 가져오기 실패:', error.message);
    
  }
}

// 함수 실행 
// fetchData()
//   .then(result => {
//     if (result) {
//       console.log('최종 처리된 데이터:', result);
//     } else {
//       console.log('데이터를 가져오지 못했습니다.');
//     }
//   });