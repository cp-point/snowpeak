'use client';

import { useState } from 'react';
import * as RadixAccordion from '@radix-ui/react-accordion';
import clsx from 'clsx';
import Image from 'next/image';

import { ShareDialog } from '@/features/common/shareDialog';
import { Button } from '@/components/buttons/button';
import { IconButton } from '@/components/buttons/iconButton';
import { WishButton } from '@/components/buttons/wishButton';
import {
  MinusIcon,
  PlusIcon,
  ShareIcon,
  WarningCircleIcon,
} from '@/components/icons';
import { Radio } from '@/components/inputs/radio';
import { RadioGroup } from '@/components/inputs/radio/RadioGroup.ui';
import { Stepper } from '@/components/inputs/stepper';
import { Tag } from '@/components/others/tag';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';

import styles from './ProductDetailInfo.module.scss';

export const ProductDetailInfo = ({ className }: { className?: string }) => {
  const {
    triggerProps: myBenefitTriggerProps,
    tooltipProps: myBenefitTooltipProps,
    isOpen: myBenefitIsOpen,
  } = useTooltip();
  const {
    triggerProps: pointTriggerProps,
    tooltipProps: pointTooltipProps,
    isOpen: pointIsOpen,
  } = useTooltip();
  const [benefitValue, setBenefitValue] = useState<string[]>([]);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const classNames = clsx(styles['product-detail-info'], className);

  return (
    <div className={classNames}>
      <div className={styles.flags}>
        <Tag>신상품</Tag>
        <Tag>설봉제</Tag>
        <Tag>COLLABO</Tag>
        <Tag color="red">SALE</Tag>
        <Tag color="gray">LIMITED</Tag>
        <Tag color="gray">매장전용</Tag>
      </div>
      <div className={styles.line}>엔트리라인</div>
      <div className={styles.title}>
        <div className={styles['title-en']}>Living Shell Long Pro.</div>
        <div className={styles['title-ko']}>리빙 쉘 롱 Pro.</div>
        <div className={styles.utils}>
          <WishButton
            size={{
              mob: '2.4rem',
              pc: '3.6rem',
            }}
          >
            123
          </WishButton>
          <ShareDialog
            open={isShareDialogOpen}
            onOpenChange={open => {
              setIsShareDialogOpen(open);
            }}
          >
            <IconButton
              size={{
                mob: '2.4rem',
                pc: '3.6rem',
              }}
            >
              <ShareIcon />
            </IconButton>
          </ShareDialog>
        </div>
      </div>
      <div className={styles.code}>
        <Tag color="dark-gray" variant="outline" round>
          TP-660
        </Tag>
        <Tag round>Darkolive</Tag>
      </div>
      <div className={styles.price}>
        <div className={styles['regular-price']}>1,000,000원</div>
        <div className={styles['discount-rate']}>10%</div>
        <div className={styles['discount-price']}>
          <strong>900,000</strong>원
        </div>
      </div>
      <RadixAccordion.Root
        type="multiple"
        value={benefitValue}
        onValueChange={setBenefitValue}
        className={styles.accordion}
      >
        <RadixAccordion.Item value="my" className={styles['accordion-item']}>
          <RadixAccordion.Header className={styles['accordion-header']}>
            나의 최대 혜택가{' '}
            <IconButton
              size="2rem"
              {...myBenefitTriggerProps}
              style={{
                marginLeft: '0.6rem',
              }}
            >
              <WarningCircleIcon />
            </IconButton>
            {myBenefitIsOpen && (
              <Tooltip {...myBenefitTooltipProps}>
                <TooltipDescription>
                  중복 쿠폰 적용은 결제 페이지에서 확인 가능하며,
                  <br />
                  일부 쿠폰의 경우 조건에 따라 사용 제한이 있을 수 있습니다.
                </TooltipDescription>
              </Tooltip>
            )}
            <div className={styles['benefit-price']}>
              <div className={styles['benefit-discount-rate']}>10%</div>
              <strong>1,000,000</strong>원
            </div>
            <RadixAccordion.Trigger className={styles['accordion-trigger']}>
              {benefitValue.includes('my') ? <MinusIcon /> : <PlusIcon />}
            </RadixAccordion.Trigger>
          </RadixAccordion.Header>
          <RadixAccordion.Content className={styles['accordion-content']}>
            <dl className={styles['coupon-list']}>
              <dt>사용 가능 쿠폰</dt>
              <dd>
                <RadioGroup
                  name="coupon"
                  defaultValue="coupon1"
                  direction="column"
                >
                  <Radio size="small" value="coupon1">
                    장바구니 15% 할인
                    <strong>- 249,000</strong>
                  </Radio>
                  <Radio size="small" value="coupon2">
                    신규 가입 축하 10% 할인
                    <strong>- 249,000</strong>
                  </Radio>
                  <Radio size="small" value="coupon3">
                    기어 상품 10만원 할인
                    <strong>- 249,000</strong>
                  </Radio>
                </RadioGroup>
              </dd>
            </dl>
            <div className={styles['empty-benefit']}>
              해당 상품에 적용 가능한 쿠폰이 없습니다.
            </div>
          </RadixAccordion.Content>
        </RadixAccordion.Item>
        <RadixAccordion.Item value="point" className={styles['accordion-item']}>
          <RadixAccordion.Header className={styles['accordion-header']}>
            포인트 적립 혜택{' '}
            <IconButton size="2rem" {...pointTriggerProps}>
              <WarningCircleIcon />
            </IconButton>
            {pointIsOpen && (
              <Tooltip {...pointTooltipProps}>
                <TooltipDescription>
                  ※ 적립 포인트는 결제금액에 따라 변동될 수 있습니다.
                </TooltipDescription>
              </Tooltip>
            )}
            <RadixAccordion.Trigger className={styles['accordion-trigger']}>
              {benefitValue.includes('point') ? <MinusIcon /> : <PlusIcon />}
            </RadixAccordion.Trigger>
          </RadixAccordion.Header>
          <RadixAccordion.Content className={styles['accordion-content']}>
            <dl className={styles['point-list']}>
              <div>
                <dt>SP 포인트 적립</dt>
                <dd>
                  <strong>+ 44,820</strong> SPpt{' '}
                </dd>
              </div>
              <div>
                <dt>LV 포인트 적립</dt>
                <dd>
                  <strong>+ 2,241,000</strong> LVpt{' '}
                </dd>
              </div>
            </dl>
            <div className={styles['empty-benefit']}>
              적립 포인트는 로그인 후 확인할 수 있습니다.
            </div>
          </RadixAccordion.Content>
        </RadixAccordion.Item>
      </RadixAccordion.Root>
      <dl className={styles.options}>
        <div className={styles['options-item']}>
          <dt className={styles['options-title']}>색상</dt>
          <dd className={styles['options-content']}>
            <div className={styles['select-list']}>
              <label className={styles['select-list-item']}>
                <input type="radio" name="color" id="color1" defaultChecked />
                <span />
                <Image
                  priority
                  src="/@dummy/img/product-2.png"
                  width={60}
                  height={60}
                  alt="color"
                />
              </label>
              <label className={styles['select-list-item']}>
                <input type="radio" name="color" id="color2" />
                <span />
                <Image
                  priority
                  src="/@dummy/img/product-2.png"
                  width={60}
                  height={60}
                  alt="color"
                />
              </label>
              <label className={styles['select-list-item']}>
                <input type="radio" name="color" id="color3" disabled />
                <span />
                <Image
                  priority
                  src="/@dummy/img/product-2.png"
                  width={60}
                  height={60}
                  alt="color"
                />
              </label>
            </div>
          </dd>
        </div>
        <div className={styles['options-item']}>
          <dt className={styles['options-title']}>사이즈</dt>
          <dd className={styles['options-content']}>
            <div className={styles['select-list']}>
              <label className={styles['select-list-item']}>
                <input type="radio" name="size" id="size1" defaultChecked />
                <span />S
              </label>
              <label className={styles['select-list-item']}>
                <input type="radio" name="size" id="size2" defaultChecked />
                <span />M
              </label>
              <label className={styles['select-list-item']}>
                <input type="radio" name="size" id="size3" />
                <span />L
              </label>
              <label className={styles['select-list-item']}>
                <input type="radio" name="size" id="size3" disabled />
                <span />
                XL
              </label>
              <label className={styles['select-list-item']}>
                <input type="radio" name="size" id="size4" disabled />
                <span />
                XL
              </label>
            </div>
          </dd>
        </div>
        <div className={styles['options-item']}>
          <dt className={styles['options-title']}>수량</dt>
          <dd className={styles['options-content']}>
            <Stepper defaultValue={1} min={1} />
          </dd>
        </div>
      </dl>
      <dl className={styles.total}>
        <dt className={styles['total-title']}>총 상품 금액</dt>
        <dd className={styles['total-content']}>
          <strong>2,241,000</strong>원
        </dd>
      </dl>
      <div className={styles.actions}>
        <Button size="large" color="gray">
          장바구니에 담기
        </Button>
        <Button size="large">바로 구매하기</Button>
      </div>
    </div>
  );
};
