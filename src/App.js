import React, { useState } from 'react';

const IngredientChecklist = () => {
  // 1. 백엔드(또는 DB)에서 받아왔다고 가정하는 기본 재료 리스트
  const baseIngredients = ['돼지고기', '김치', '두부', '대파', '고춧가루'];

  // 2. C++의 해시맵 역할을 할 리액트 상태(State) 만들기
  // 초기값은 비어있는 객체 {} 입니다.
  const [checkedItems, setCheckedItems] = useState({});

  // 3. 체크박스를 클릭했을 때 실행될 함수
  const handleCheck = (ingredient) => {
    setCheckedItems((prevMap) => {
      // 리액트의 핵심: 원본을 직접 수정하지 않고, 복사본을 만들어 업데이트합니다.
      return {
        ...prevMap, // 기존 해시맵의 데이터(... 연산자로 복사)를 펼쳐 넣고
        [ingredient]: !prevMap[ingredient] // 방금 클릭한 재료의 true/false 값을 반전!
      };
    });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>🥘 김치찌개 재료 확인</h3>
      <p>들어가는 재료를 체크해주세요.</p>

      {/* 4. 배열의 map 함수를 돌면서 체크박스 화면에 그리기 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {baseIngredients.map((ingredient) => (
          <label key={ingredient} style={{ cursor: 'pointer' }}>
            <input
              type="checkbox"
              // 해시맵에서 해당 재료의 값을 찾아 체크 상태 유지 (처음엔 값이 없으니 false로 처리)
              checked={checkedItems[ingredient] || false}
              onChange={() => handleCheck(ingredient)}
            />
            {ingredient}
          </label>
        ))}
      </div>

      <hr />
      
      {/* 개발자 확인용: 현재 해시맵(객체)에 데이터가 어떻게 담기는지 실시간으로 보여줍니다. */}
      <h4>현재 해시맵(State) 데이터 구조:</h4>
      <pre
        style={{ background: '#f4f4f4', padding: '10px', borderRadius: '5px' }}
      >
        {JSON.stringify(checkedItems, null, 2)}
      </pre>
    </div>
  );
};

export default IngredientChecklist;