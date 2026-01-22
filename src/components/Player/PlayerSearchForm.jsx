import React from 'react';

// src/components/Player/PlayerSearchForm.jsx

const PlayerSearchForm = ({ onSort, onTeamFilter, changeInput, text }) => {
    return (
        <div className="player_form_container">
            {/* 왼쪽 그룹: 필터 및 정렬 */}
            <div className="filter_group">
                <select className="player_select" onChange={(e) => onTeamFilter(e.target.value)}>
                    <option value="">모든 팀 보기</option>
                    <option value="키움히어로즈">키움히어로즈</option>
                    <option value="기아타이거즈">KIA타이거즈</option>
                    <option value="엘지트윈스">LG트윈스</option>
                    <option value="삼성라이온즈">삼성라이온즈</option>
                    <option value="두산베어스">두산베어스</option>
                    <option value="한화이글스">한화이글스</option>
                    <option value="SSG랜더스">SSG랜더스</option>
                    <option value="엔씨다이노스">NC다이노스</option>
                    <option value="롯데자이언츠">롯데자이언츠</option>
                    <option value="케이티위즈">KT위즈</option>
                    <option value="MLB">MLB</option>
                </select>

                <select onChange={(e) => onSort(e.target.value)}>
                    <option value="title">이름순 정렬</option>
                    <option value="number">번호순 정렬</option>
                    <option value="position">포지션순 정렬</option>
                </select>
            </div>

            {/* 오른쪽 그룹: 검색창 */}
            <div className="search_group">
                <input
                    type="text"
                    placeholder="선수명을 입력하세요"
                    value={text}
                    onChange={changeInput}
                />
            </div>
        </div>
    );
};

export default PlayerSearchForm;
