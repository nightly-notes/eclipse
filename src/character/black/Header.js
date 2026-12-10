import tetra from '../../img/character/eclipse/tetra.png';
import white from '../../img/character/etc/white.png';
import '../../css/Header.css';

export default function Header() {
    // <div className="char04">
  return (
    <header>
      {/* <div style={{background: `url(${tetra}) no-repeat 50% 0`, backgroundPosition:'calc(50% + 250px) -20px', backgroundSize:'1500px'}}> */}
      <div>
        {/* tetra : 이미지 크기 문제로 backgroundSize 추가 */}
        <h1>
          <b>CYP. 전산 조종 능력자</b>
          <span> 
            변혁의<em>블랙</em>
          </span>
        </h1>
        <h2>연관 캐릭터</h2>
        <p className="lst_char">
          <a href="https://cyphers.nexon.com/game/character/info/rick" target="_blank">
            <img
              src="https://resource.cyphers.co.kr/ui/img/char/char48.png"
              onMouseEnter={(e) => (e.target.src = "https://resource.cyphers.co.kr/ui/img/char/char48_on.png")}
              onMouseLeave={(e) => (e.target.src = "https://resource.cyphers.co.kr/ui/img/char/char48.png")}
              alt="릭"
            />
            <em>릭</em>
          </a>
        </p>
        
        {/* 메인일러 출처 표기 */}
        {/* <div style={{position: 'relative', display:'block'}}>
          <p style={{position:'absolute', right:'calc(50% - 600px)', top:'320px'}}>ⓒ카뮤</p>
        </div> */}
        
      </div>
    </header>
  );
}