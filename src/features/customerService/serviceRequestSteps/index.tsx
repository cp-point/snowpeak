import clsx from 'clsx';

import { HexagonCheckIcon, HexagonIcon } from '@/components/icons';

import styles from './ServiceRequestSteps.module.scss';

import type { ComponentPropsWithRef } from 'react';

const SIGNUP_STEPS = [
  {
    id: 'terms',
    label: (
      <span>
        제품
        <br className="visible-mob" /> 정보 입력
      </span>
    ),
    number: 1,
  },
  {
    id: 'verification',
    label: (
      <span>
        접수자
        <br className="visible-mob" /> 정보 입력
      </span>
    ),
    number: 2,
  },
];

export interface ServiceRequestStepsProps extends ComponentPropsWithRef<'div'> {
  currentStep: number;
}

export const ServiceRequestSteps = ({
  currentStep,
  className,
  ...rest
}: ServiceRequestStepsProps) => {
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
