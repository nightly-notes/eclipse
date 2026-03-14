import img from '../../img/main/episode/epi11.png';

export default function Episode() {
    return (
    <div>
        <h1 className='title'>지켜야 할 것</h1>
        
        <div className='paragraph'>
            <img
                src={img}
                alt=""
                style={{width:'90%', display: 'block', margin:'0 auto'}}
            />
            <p>&nbsp;</p>
            <p style={{textAlign: 'center'}}>가졌다고 생각한 모든 것을 잃었다. 이번엔 잃지 않을 수 있을까?</p>
        </div>

    </div>
    );
}