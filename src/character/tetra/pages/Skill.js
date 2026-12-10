import SkillBox from './SkillBox';
import { skills } from './SkillData';

export default function Skill() {
	const skillList = [
		{ keyNum: 1, firstUlt: '스칼라', secondUlt: '스칼라' },	// 좌클릭
		{ keyNum: 2, firstUlt: '존재 비율', secondUlt: '존재 비율' },	// 우클릭
		{ keyNum: 5, firstUlt: '-', secondUlt: '-' },	// Q
		{ keyNum: 9, firstUlt: '엔트로피 테트락티스', secondUlt: '인피니티 알제브라' },	// E
		{ keyNum: 6, firstUlt: '솔리드', secondUlt: '솔리드' },	// F
		{ keyNum: 7, firstUlt: '키스샷', secondUlt: '키스샷' },	// SPACE
		{ keyNum: 4, firstUlt: '예각', secondUlt: '예각' },	// Shift + 좌클릭
		{ keyNum: 3, firstUlt: '시그마', secondUlt: '스멕틱' },	// 양클릭
		{ keyNum: 8, firstUlt: '아이솔', secondUlt: '아이솔' },	// 휠업
	];

	const moveToSkill = (name) => {
		document.getElementById(name)?.scrollIntoView({
			behavior: "smooth",
			block: "start",
		});
	};

	return (
    <section className="content">
		<h2 class="mb2">스킬 목록</h2>
		<p class="txt">스킬명을 눌러 해당 스킬의 자세한 정보를 확인할 수 있습니다.</p>

		<div class="skill_lst_box">
			<table class="skill_lst" cellpadding="0" cellspacing="0" border="0">
				<thead>
					<tr>
						<th width="39.3%">1st 궁극기</th>
						<th width="21.5%">조작키</th>
						<th width="*">2nd 궁극기</th>
					</tr>
				</thead>
				<tbody>
					{skillList.map((row) => (
						<tr>
							<td class="skill-link">
								{row.firstUlt === '-' ? 
									(<>{row.firstUlt}</>) :
									<a onClick={() => moveToSkill(row.firstUlt)}>{row.firstUlt}</a>
								}
							</td>
							<td class={`key key${row.keyNum}`}></td>
							<td class="skill-link">
								{row.secondUlt === '-' ? 
									(<>{row.secondUlt}</>) :
									<a onClick={() => moveToSkill(row.secondUlt)}>{row.secondUlt}</a>
								}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>

		{skills.map((skill, idx) => (
			<SkillBox key={idx} skill={skill} />
		))}
	</section>
	);
}