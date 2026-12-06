import eunseol from '../../img/character/eclipse/eunseol.png';
import '../../css/Header.css';

export default function Header() {
    // <div className="char04">
  return (
    <header>
      <div style={{background: `url(${eunseol}) no-repeat 50% 0`, backgroundPosition:'calc(50% + 200px) -40px', backgroundSize:'1300px'}}>
        <h1>
          <b>CYP. 세포 조작 능력자</b>
          <span> 
            강탈자<em>은설</em>
          </span>
        </h1>
        <h2>연관 캐릭터</h2>
        <p className="lst_char">
          <a href="https://cyphers.nexon.com/game/character/info/ludwig" target="_blank">
            <img
              src="https://resource.cyphers.co.kr/ui/img/char/char57.png"
              onMouseEnter={(e) => (e.target.src = "https://resource.cyphers.co.kr/ui/img/char/char57_on.png")}
              onMouseLeave={(e) => (e.target.src = "https://resource.cyphers.co.kr/ui/img/char/char57.png")}
              alt="헬레나"
            />
            <em>헬레나</em>
          </a>
        </p>
        
        {/* 메인일러 출처 표기 */}
        <div style={{position: 'relative', display:'block'}}>
          <p style={{position:'absolute', right:'calc(50% - 600px)', top:'320px'}}>ⓒ고쇼</p>
        </div>
        
      </div>
    </header>
  );
}