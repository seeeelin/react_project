import React from 'react';
import './style.css';

const ArchiveVisual = () => {
    return (
        <section className="archive_visual">
            <div className="inner">
                {/* 텍스트를 감싸는 네모 박스 추가 */}
                <div className="visual_box">
                    <div className="visual_txt">
                        <h2>Losing Series</h2>
                    </div>
                </div>
            </div>
        </section>
    );
};
// const ArchiveVisual = ({ onDateClick }) => {
//     return (
//         <section className="archive_visual">
//             <div className="visual_box" onClick={onDateClick} style={{ cursor: 'pointer' }}>
//                 <div className="visual_txt">
//                     <p style={{ color: '#fff', marginBottom: '10px' }}>날짜를 클릭하여 직관 기록을 확인하세요</p>
//                     <h2>2024.05.05</h2>
//                     <span className="click_hint">Click to Open Archive</span>
//                 </div>
//             </div>
//         </section>
//     );
// };
export default ArchiveVisual;
