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
          <MemberInfo.Title>홍설희님, 안녕하세요!</MemberInfo.Title>
          <MemberInfo.Text>
            다음 등급까지 10,000,000 LVpt가 남았어요.
          </MemberInfo.Text>
          <MemberInfo.BtnText>등급 혜택 보기</MemberInfo.BtnText>
        </MemberInfo.TitleWrap>
      )}

      {boxInfo.map((box, idx) => (
        <BoxInfo theme={box.theme} key={idx}>
          {box.barcode && (
            <BoxInfo.Block>
              <BoxInfo.Dummy
                src="/@dummy/img/membership-barcode.png"
                alt="membership barcode"
              >
                {box.barcode}
              </BoxInfo.Dummy>
            </BoxInfo.Block>
          )}
          {box.sppt && (
            <BoxInfo.Block>
              <BoxInfo.Title>SPpt</BoxInfo.Title>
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
