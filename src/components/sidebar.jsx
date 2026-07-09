import classes from './sidebar.module.css'
function Said() {
	return (
		<div className={classes.bar}>
			<ul>
				<li className={`${classes.item} ${classes.active}`}>
					<a href='#!'>Profile</a>
				</li>
				<li className={classes.item}>
					<a href='#!'>Messages</a>
				</li>
				<li className={classes.item}>
					<a href='#!'>News</a>
				</li>
				<li className={classes.item}>
					<a href='#!'>Music</a>
				</li>
				<li className={classes.item}>
					<a href='#!'>Setings</a>
				</li>
			</ul>
		</div>
	)
}
export default Said
