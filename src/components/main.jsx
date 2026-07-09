import clas from './main.module.css'

function Main() {
	return (
		<div className={clas.content}>
			<div className={clas.img}>
				<img
					className={clas.fon}
					src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1Y2HgXOlyQ4f0sIpjzsmhVbSbNvL3Y8UbRqRJcM5iog&s=10'
					alt=''
				/>
			</div>
			<div className={clas.info}>
				<div>
					<img
						className={clas.berd}
						src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXdNlaYE154CJNsptqM_FMcxOe_9dsLINgKYcOtwknaw&s=10'
						alt=''
					/>
				</div>
				<div className={clas.infotext}>
					<div>
						<h2>Dmitry K</h2>
					</div>
					<div>
						<p>
							Date of British: 2 january
							<br />
							City: Minsk
							<br />
							Education: BSU'11
							<br />
							Web Site: <a href='https//it-kamasutra'>https//it-kamasutra</a>
						</p>
					</div>
				</div>
			</div>
		</div>
	)
}
export default Main
