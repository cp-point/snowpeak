import clsx from 'clsx';

import { GuideList } from '@/features/mypage/guideList';
import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogClose } from '@/components/dialog/DialogClose.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogFoot } from '@/components/dialog/DialogFoot.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';

// import { TableList } from '@/components/tableList';
// import { TableListBody } from '@/components/tableList/TableListBody.ui';
// import { TableListCell } from '@/components/tableList/TableListCell.ui';
// import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
// import { TableListRow } from '@/components/tableList/TableListRow.ui';

import styles from './memberInfo.module.scss';

import type { ComponentPropsWithRef } from 'react';

const TitleWrap = ({ children, ...rest }: ComponentPropsWithRef<'span'>) => {
  return (
    <span className={styles['title-wrap']} {...rest}>
      {children}
    </span>
  );
};

const Title = ({ children, ...rest }: ComponentPropsWithRef<'span'>) => {
  return (
    <span className={styles.title} {...rest}>
      {children}
    </span>
  );
};
const Text = ({ children, ...rest }: ComponentPropsWithRef<'span'>) => {
  return (
    <span className={styles.text} {...rest}>
      {children}
    </span>
  );
};
const BtnText = ({
  className,
  children,
  ...rest
}: ComponentPropsWithRef<'button'>) => {
  const classNames = {
    memberInfo: clsx(styles['btn-text'], className),
  };

  const guideData = [
    {
      title: '1) 다이아몬드 등급 혜택',
      items: [
        {
          content: <>구매 금액의 9% 스노우피크 포인트(SPpt) 적립</>,
        },
        {
          content: <>Snow Peak Way Premium 확정 참가권(년 1회) 지급</>,
        },
        {
          content: <>다이아몬드 등급 축하 기프트 증정 (최초 1회) 증정</>,
        },
      ],
    },
    {
      title: '2) 일본 니가타 HQ 캠핑투어',
      items: [
        {
          content: (
            <>
              약 5만평의 대자연에 위치한 스노우피크 본사에서의 캠핑을 통해
              스노우피크가 제안하는 체험가치를 느껴보세요. (블랙 등급 이상 신청
              가능)
            </>
          ),
        },
      ],
    },
    {
      title: '3) Loyal Engagement',
      items: [
        {
          content: (
            <>
              연말, 한해를 소중히 마무리하기 위해 좀 더 많은 유저 여러분들과의
              뜻깊은 만남을 준비합니다.
            </>
          ),
        },
        {
          content: (
            <>
              Special Meeting : 신제품 전시 및 간단한 케이터링 서비스를
              제공합니다. (블랙 등급 이상 신청 가능)
            </>
          ),
        },
        {
          content: (
            <>
              Loyal Engagement : Special Meeting 보다 더욱 특별한 자리에서 뜻
              깊은 만남을 준비합니다. (사파이어 등급 이상 신청 가능)
            </>
          ),
        },
        {
          content: <>※ 각 이벤트의 중복 참석은 불가한 점 양해 부탁드립니다.</>,
          showDash: false,
        },
      ],
    },
    {
      title: '4) F&B 할인쿠폰 증정',
      items: [
        {
          content: (
            <>
              스노우피크가 제안하는 식(食) 체험 서비스 매장에서 사용 가능한
              모바일 할인 쿠폰을 증정합니다. (사파이어 등급 이상)
            </>
          ),
        },
      ],
    },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className={classNames.memberInfo} {...rest}>
          {children}
        </button>
      </DialogTrigger>
      <DialogContent maxWidth="100rem">
        <DialogTitle className={styles['dialog-title']}>
          등급 혜택 안내
        </DialogTitle>
        <DialogBox className={styles['dialog-box']}>
          <MemberInfo.GradeTableList />
          <GuideList
            guideItems={guideData}
            listStyle={{ paddingLeft: '0' }}
            wrapStyle={{ marginTop: '3rem' }}
          />
        </DialogBox>
        <DialogFoot className={styles['dialog-foot']}>
          <DialogClose asChild>
            <Button>확인</Button>
          </DialogClose>
        </DialogFoot>
      </DialogContent>
    </Dialog>
  );
};

const GradeTableList = () => {
  return (
    <div className={styles['table-wrap']}>
      <table style={{ borderCollapse: 'collapse', textAlign: 'center' }}>
        <thead>
          <tr>
            <th>구분</th>
            <th>Regular</th>
            <th>Silver</th>
            <th>Gold</th>
            <th>Platinum</th>
            <th>Black</th>
            <th>Sapphire</th>
            <th>Diamond</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Snow Peak Way 참가</td>
            <td>신청가능</td>
            <td>신청가능</td>
            <td>신청가능</td>
            <td>신청가능</td>
            <td>신청가능</td>
            <td>신청가능</td>
            <td>신청가능</td>
          </tr>
          <tr>
            <td>Snow Peak Way Premium 참가</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>신청가능</td>
            <td>신청가능</td>
            <td>확정참가</td>
          </tr>
          <tr>
            <td>Special Meeting 참가</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>신청가능</td>
            <td>신청가능</td>
            <td>신청가능</td>
          </tr>
          <tr>
            <td>한정 상품 우선 구매</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>신청가능</td>
            <td>신청가능</td>
            <td>신청가능</td>
          </tr>
          <tr>
            <td>Outdoor Lifestyle Catalog 증정</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>개별발송</td>
            <td>개별발송</td>
            <td>개별발송</td>
          </tr>
          <tr>
            <td>연말 감사 노벨티 증정</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>신청가능</td>
            <td>신청가능</td>
            <td>신청가능</td>
          </tr>
          <tr>
            <td>나가타 HQ 캠핑투어</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>신청가능</td>
            <td>신청가능</td>
            <td>신청가능</td>
          </tr>
          <tr>
            <td>Loyal Engagement 참가</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>신청가능</td>
            <td>신청가능</td>
          </tr>
          <tr>
            <td>F&B 할인쿠폰 증정</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>개별발송</td>
            <td>개별발송</td>
          </tr>
          <tr>
            <td>다이아몬드 랭크업 축하 기프트 증정</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>-</td>
            <td>개별발송</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export const MemberInfo = ({
  children,
  ...rest
}: ComponentPropsWithRef<'div'>) => {
  const classNames = {
    memberInfo: clsx(styles['member-info']),
  };
  return (
    <div className={classNames.memberInfo} {...rest}>
      {children}
    </div>
  );
};
MemberInfo.TitleWrap = TitleWrap;
MemberInfo.Title = Title;
MemberInfo.Text = Text;
MemberInfo.BtnText = BtnText;
MemberInfo.GradeTableList = GradeTableList;
