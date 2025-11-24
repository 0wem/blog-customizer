import clsx from 'clsx';
import styles from './index.module.scss';

type SeparatorProps = {
	variant?: 'default' | 'white' | 'double' | 'buttons';
};

export const Separator = ({ variant = 'default' }: SeparatorProps) => {
	if (variant === 'double') {
		return (
			<div className={styles.doubleSeparator}>
				<div className={styles.separatorBlock}></div>
				<div className={styles.separatorDivider}></div>
				<div className={styles.separatorBlock}></div>
			</div>
		);
	}

	return (
		<div
			className={clsx(
				styles.separator,
				variant === 'white' && styles.separatorWhite,
				variant === 'buttons' && styles.separatorButtons
			)}></div>
	);
};
