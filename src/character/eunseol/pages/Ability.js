import position from '../../../img/character/position/탱커.png';

export default function Ability() {
  return (
    <section className="content">
      <h2 className="mb3">타입 및 능력</h2>
      <p className="txt">'데이터 수집 {'>'} 세포 조작' 매커니즘에 따른 적의 행동 방해, 무력화</p>

      <div className="s1_1">
        <h3>캐릭터 타입</h3>
        <div className="st_bar s1_11">
          <p>근거리</p>
          <p className="cnt cnt1"><i style={{left: `37.6%`}}>3</i></p>
          <p>원거리</p>
        </div>

        <div className="st_bar s1_12">
          <p>대인</p>
          <p className="cnt cnt2"><i style={{left: `28.2%`}}>2</i></p>
          <p>공성</p>
        </div>
        
        {/* 260306 포지션부분 자체 제작 */}
        <div style={{display: "flex", gap: "2px"}}>
          <div className="s1_13" style={{height: "140px"}}>
            <div style={{display: "block", width: "100px"}}>
              <p>탱커</p>
            </div>
            <div>
              <img src={position}/>
            </div>
          </div>
          <div className="s1_13" style={{height: "140px"}}>
            <div style={{display: "block", width: "100px"}}>
              <p>조작난이도</p>
              <p>어려움</p>
            </div>
            <div>
              ★★★
            </div>
          </div>
        </div>
        
        {/* 기존 : 포지션 삭제 버전 */}
        {/* <h3 style={{ marginTop: "23px" }}>조작 난이도</h3>
        <div className="s1_13">★★ <span>보통</span></div> */}
      </div>

      <div className="s1_2">
        <h3>능력</h3>
        <div className="s1_21">
          <p>공격<em>105</em></p>
          <p>치명<em>60</em></p>
          <p>체력<em>1880</em></p>
          <p>회피<em>60</em></p>
          <p>방어<em>13</em></p>
          <p>이동<em>325</em></p>
        </div>
      </div>

      <div className="s1_3">
        <h3>특수능력</h3>
        <div className="s1_31">
          <p><span><img src="https://resource.cyphers.co.kr/ui/img/character/special_skill/10.png" alt="약화" /></span><em>약화★☆</em></p>
          <p><span><img src="https://resource.cyphers.co.kr/ui/img/character/special_skill/2.png" alt="무력화" /></span><em>무력화★☆</em></p>
          <p><span></span><em>-</em></p>
        </div>
      </div>

      <div className="s1_4">
        <h2>활용정보</h2>
        <h3>강점</h3>
        <p className="txt">
          데이터 수집을 이용한 '세포 조작' 능력으로 근거리에서 강력한 상태이상을 걸 수 있습니다. 여러 명의 데이터를 수집했을 경우, 동시에 '세포 조작'이 가능합니다. 
        </p>

        <h3 className="mt23">약점</h3>
        <p className="txt">
          데이터 수집이 되지 않았을 때 낮은 성능을 보입니다.
          강제적인 '데이터 수집 {'>'} 세포 조작' 매커니즘에 더해, 한 번의 '세포 조작' 능력 사용 뒤엔 데이터가 초기화되므로, 다시 데이터를 수집해야합니다. 
        </p>

        <h3 className="mt23">사용할 때</h3>
        <p className="txt">
          '급습' 스킬을 사용하여 적진에 빠르게 침투하고, 딜레이가 짧은 '강탈' 스킬을 사용하여 상대의 데이터를 얻어내야 합니다. 그것을 통해 '세포 조작 - 괴사' 능력을 활성화시켜 가장 최근에 피해를 입힌 상대의 움직임을 봉쇄할 수 있습니다. 한 번 사용 뒤엔 데이터가 초기화되기 때문에, '세포 조작'을 언제 쓸지 적절히 판단하는 것이 중요합니다.
        </p>

        <h3 className="mt23">상대할 때</h3>
        <p className="txt">
          은설은 근접에서 공격해 데이터를 수집하지 않으면 '세포 조작' 능력을 사용할 수 없기에 원거리에서 공격하는 것이 중요합니다. 또한, 한 번 '세포 조작' 스킬을 사용하면 다음 '세포 조작' 스킬 시전 시까지 사전 준비가 긴 편이므로, 적당한 거리를 유지하며 집중적으로 공격한다면 쉽게 공략할 수 있습니다. 
        </p>
      </div>
    </section>
  );
}