import img from '../../img/main/episode/epi27.png';

export default function Episode() {
    return (
    <div>
        <h1 className='title'>뉴욕으로 가는 길</h1>
        
        <div className='paragraph'>
            <img
                src={img}
                alt=""
                style={{width:'90%', display: 'block', margin:'0 auto'}}
            />
            <p>&nbsp;</p>
            <p style={{textAlign: 'center'}}>그의 설계는 실패한 적이 없었다.</p>
        </div>

    </div>
    );
}