import Image from 'next/image';

import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import { Logo } from '@/components/icons';

import styles from './boxInfo/boxInfo.module.scss';
import { BoxInfo } from './boxInfo';
import { MemberInfo } from './memberInfo';

import type { ReactNode } from 'react';

interface BoxInfoData {
  theme: 'light' | 'dark';
  barcode?: string;
  sppt?: string;
  list?: { title: ReactNode; description: ReactNode }[];
}

interface UserInfoAreaProps {
  boxInfo: BoxInfoData[];
  memberInfo?: boolean;
}

const UserInfoArea = ({ boxInfo, memberInfo }: UserInfoAreaProps) => {
  return (
    <MemberInfo>
      {memberInfo && (
        <MemberInfo.TitleWrap>
          <MemberInfo.Title>홍설희님은 Black 등급입니다.</MemberInfo.Title>
          <MemberInfo.Text>
            Sapphire 등급까지 10,000,000 LVpt가 남았어요.
          </MemberInfo.Text>
          <MemberInfo.BtnText>등급 혜택 보기</MemberInfo.BtnText>
        </MemberInfo.TitleWrap>
      )}

      {boxInfo.map((box, idx) => (
        <BoxInfo theme={box.theme} key={idx}>
          {box.barcode && (
            <BoxInfo.Block>
              <Dialog>
                <DialogTrigger asChild>
                  <div className={styles['btn-trigger']}>
                    <BoxInfo.Dummy
                      src="/@dummy/img/membership-barcode.png"
                      alt="membership barcode"
                      className={styles['btn-trigger']}
                    >
                      {box.barcode}
                    </BoxInfo.Dummy>
                  </div>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle></DialogTitle>
                  <DialogBox>
                    <Logo className={styles.logo} />
                    <div className={styles['img-wrap']}>
                      <Image
                        className={styles.img}
                        fill
                        sizes="(max-width: 768px) 100vw, 136px"
                        src="/@dummy/img/membership-barcode.png"
                        alt="membership barcode"
                      />
                    </div>
                    <span className={styles['barcode-num']}>911111086407</span>
                  </DialogBox>
                </DialogContent>
              </Dialog>
            </BoxInfo.Block>
          )}
          {box.sppt && (
            <BoxInfo.Block>
              <BoxInfo.Title>현재 LVpt</BoxInfo.Title>
              <BoxInfo.Description>{box.sppt}</BoxInfo.Description>
            </BoxInfo.Block>
          )}
          {box.list?.map((item, i) => (
            <BoxInfo.Block key={i}>
              <BoxInfo.Title>{item.title}</BoxInfo.Title>
              <BoxInfo.Description>{item.description}</BoxInfo.Description>
            </BoxInfo.Block>
          ))}
        </BoxInfo>
      ))}
    </MemberInfo>
  );
};

export default UserInfoArea;
