import img from '../../img/main/episode/epi18.png';

export default function Episode() {
    return (
    <div>
        <h1 className='title'>그림자 속 회담, 1934</h1>
        
        <div className='paragraph'>
            <img
                src={img}
                alt=""
                style={{width:'90%', display: 'block', margin:'0 auto'}}
            />
            <p>&nbsp;</p>
            <p style={{textAlign: 'center'}}>액자에 종종 기괴한 그림이 보여. 이건 실체일까, 허상일까? 넌 알겠니?</p>
        </div>

    </div>
    );
}