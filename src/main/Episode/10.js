import img from '../../img/main/episode/epi10.png';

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
            <p style={{textAlign: 'center'}}>이보다 더 소중한 것은 없다.</p>
        </div>

    </div>
    );
}