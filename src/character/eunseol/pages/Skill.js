import { useRef } from 'react';
import SkillBox from './SkillBox';
import { skills } from './SkillData';

export default function Skill() {
	const skillList = [
		{ keyNum: 1, firstUlt: '할퀴기', secondUlt: '할퀴기' },	// 좌클릭
		{ keyNum: 2, firstUlt: '강탈', secondUlt: '강탈' },	// 우클릭
		{ keyNum: 5, firstUlt: '세포 조작 - 괴사', secondUlt: '세포 조작 - 괴사' },	// Q
		{ keyNum: 9, firstUlt: '세포 조작 - 붕괴', secondUlt: '세포 조작 - 신체 변형' },	// E
		{ keyNum: 6, firstUlt: '파열', secondUlt: '파열' },	// F
		{ keyNum: 7, firstUlt: '급습', secondUlt: '급습' },	// SPACE
		{ keyNum: 4, firstUlt: '확인사살', secondUlt: '확인사살' },	// Shift + 좌클릭
		{ keyNum: 3, firstUlt: '-', secondUlt: '-' },	// 양클릭
		{ keyNum: 8, firstUlt: '가다듬기', secondUlt: '가다듬기' },	// 휠업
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

		{/* 예외 패시브 */}
		<section className="skill_box">
			<h2 className="mb2">Progress (진척도)</h2>
			<p className="txt  mb60">데이터가 수집되는 스킬을 많이 맞을수록 '세포 조작'에 의해 무력화 되는 시간이 증가합니다. 최대 5중첩까지 가능하며, 각 중첩마다 0.1/0.15/0.2/0.25/0.3 초 증가. 데스 시 이 중첩은 초기화됩니다.</p>
		</section>
		
		{skills.map((skill, idx) => (
			<SkillBox key={idx} skill={skill}/>
		))}
	</section>
	);
}