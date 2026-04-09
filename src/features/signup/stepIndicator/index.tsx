import clsx from 'clsx';

import { HexagonCheckIcon, HexagonIcon } from '@/components/icons';

import styles from './StepIndicator.module.scss';

const SIGNUP_STEPS = [
  { id: 'verification', label: '약관동의', number: 1 },
  { id: 'terms', label: '본인인증', number: 2 },
  { id: 'info', label: '정보입력', number: 3 },
  { id: 'complete', label: '가입완료', number: 4 },
];

export const StepIndicator = ({
  currentStep,
  className,
  ...rest
}: {
  currentStep: number;
  className?: string;
}) => {
  const isStepCompleted = (stepNumber: number) => {
    return stepNumber < currentStep;
  };

  const isStepCurrent = (stepNumber: number) => {
    return stepNumber === currentStep;
  };

  const getStepStatus = (stepNumber: number) => {
    if (isStepCompleted(stepNumber)) return 'completed';
    if (isStepCurrent(stepNumber)) return 'current';
    return 'pending';
  };

  return (
    <div className={clsx(styles.container, className)} {...rest}>
      <div className={styles.bar} />
      {SIGNUP_STEPS.map(step => {
        const status = getStepStatus(step.number);

        const stepClasses = clsx(styles.step, {
          [styles.completed]: status === 'completed',
          [styles.current]: status === 'current',
        });

        return (
          <div key={step.id}>
            <div className={stepClasses}>
              <div className={styles['step-icon']}>
                <HexagonIcon />
                {status === 'completed' ? (
                  <HexagonCheckIcon className={styles['check-mark']} />
                ) : (
                  <span className={styles['step-number']}>{step.number}</span>
                )}
              </div>
              <span className={styles['step-label']}>{step.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
