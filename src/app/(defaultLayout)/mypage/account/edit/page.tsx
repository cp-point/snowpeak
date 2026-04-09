'use client';

import { ContentHead } from '@/features/mypage/contentLayout';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import { Button } from '@/components/buttons/button';
import { Checkbox } from '@/components/inputs/checkbox';
import { CheckboxGroup } from '@/components/inputs/checkbox/CheckboxGroup.ui';
import { Datepicker } from '@/components/inputs/datepicker';
import { Form } from '@/components/inputs/form';
import { FormActions } from '@/components/inputs/form/FormActions.ui';
import { FormDescription } from '@/components/inputs/form/FormDescription.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { FormMessage } from '@/components/inputs/form/FormMessage.ui';
import { Radio } from '@/components/inputs/radio';
import { RadioGroup } from '@/components/inputs/radio/RadioGroup.ui';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { TextField } from '@/components/inputs/textField';

import styles from './page.module.scss';

const Edit = () => {
  return (
    <SidebarLayout>
      <ContentHead className={styles['content-head']}>
        회원 정보 관리
      </ContentHead>
      <MypageContentHeader className={styles.header} />
      <div className={styles['content-wrap']}>
        <div className={styles.content}>
          <Form>
            <FormItem>
              <FormLabel htmlFor="name">이름</FormLabel>
              <FormField>
                <TextField
                  block
                  id="name"
                  type="name"
                  disabled
                  placeholder="홍길동"
                  defaultValue=""
                />
              </FormField>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="userId">아이디</FormLabel>
              <FormField>
                <TextField
                  block
                  id="userId"
                  type="userId"
                  disabled
                  defaultValue=""
                  placeholder="snowpeak12"
                />
              </FormField>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="password">현재 비밀번호</FormLabel>
              <FormField>
                <TextField
                  block
                  id="password"
                  type="password"
                  defaultValue=""
                  placeholder="현재 비밀번호를 입력해 주세요."
                />
              </FormField>
              <FormMessage>비밀번호와 일치하지 않습니다.</FormMessage>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="newPassword">새 비밀번호</FormLabel>
              <FormField>
                <TextField
                  block
                  id="newPassword"
                  defaultValue=""
                  type="newPassword"
                  placeholder="새 비밀번호를 입력해 주세요."
                />
              </FormField>
              <FormDescription>
                (영문+숫자+특수문자 조합으로 8~16자)
              </FormDescription>
              <FormMessage>
                영문+숫자+특수문자 조합으로 8~16자 이내로 입력해 주세요.
              </FormMessage>
              <FormMessage>
                동일한 문자를 3번 이상 사용할 수 없습니다.
              </FormMessage>
              <FormMessage>
                연속된 문자열을 세 글자 이상 사용할 수 없습니다. (123, 321, abc,
                cba 등)
              </FormMessage>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="newPasswordConfirm">
                새 비밀번호 확인
              </FormLabel>
              <FormField>
                <TextField
                  block
                  id="newPasswordConfirm"
                  type="newPasswordConfirm"
                  defaultValue=""
                  placeholder="새 비밀번호를 한 번 더 입력해 주세요."
                />
              </FormField>
              <FormMessage>비밀번호를 한 번 더 입력해 주세요.</FormMessage>
              <FormMessage>비밀번호와 일치하지 않습니다.</FormMessage>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="phone">휴대폰 번호</FormLabel>
              <div className={styles['input-field']}>
                <div className={styles['text-field']}>
                  <FormField>
                    <TextField
                      block
                      id="phone"
                      defaultValue=""
                      placeholder="휴대폰번호를 입력해 주세요."
                      disabled
                    />
                  </FormField>
                  <FormDescription>
                    본인 인증을 진행하시면 변경된 휴대폰 번호가 자동 적용됩니다.
                  </FormDescription>
                </div>
                <Button variant="outline">본인 인증</Button>
              </div>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="birth">생년월일</FormLabel>
              <FormField>
                <Datepicker
                  readOnly
                  textFieldProps={{
                    placeholder: '1990-01-01',
                  }}
                />
              </FormField>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="gender">성별</FormLabel>
              <FormField>
                <RadioGroup>
                  <Radio value="male" readOnly checked>
                    남성
                  </Radio>
                  <Radio value="female" readOnly>
                    여성
                  </Radio>
                </RadioGroup>
              </FormField>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="email">이메일</FormLabel>
              <FormField>
                <TextField
                  block
                  id="email"
                  type="email"
                  placeholder="hongsnow@snowpeak.co.kr"
                  defaultValue=""
                />
              </FormField>
              <FormMessage>이메일 형태로 입력해 주세요.</FormMessage>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="address">주소</FormLabel>
              <FormField>
                <div className={styles['input-field']}>
                  <TextField
                    block
                    id="address1"
                    type="text"
                    placeholder="46757"
                    disabled
                    defaultValue=""
                  />
                  <Button variant="outline">검색</Button>
                </div>
                <div className={styles['text-wrap']}>
                  <TextField
                    block
                    id="address2"
                    type="text"
                    disabled
                    defaultValue=""
                    placeholder="부산 강서구 녹산산단382로14번가길 29 (송정동)"
                  />
                </div>
                <div className={styles['text-wrap']}>
                  <TextField
                    block
                    id="address3"
                    type="text"
                    defaultValue=""
                    placeholder="상세주소(가장 긴 도로명 주소글자 반영)"
                  />
                </div>
              </FormField>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="location">자주 방문하는 매장</FormLabel>
              <FormField>
                <Select block placeholder="스노우피크 HQ Lounge 목동점">
                  <SelectOption value="user">
                    스노우피크 HQ Lounge 목동점
                  </SelectOption>
                  <SelectOption value="admin">
                    스노우피크 HQ Lounge 목동점
                  </SelectOption>
                </Select>
              </FormField>
            </FormItem>

            <FormItem>
              <FormLabel htmlFor="share">
                마케팅 및 광고성 정보 수신 동의
              </FormLabel>
              <FormField>
                <CheckboxGroup className={styles['checkbox-wrap']}>
                  <Checkbox value="sms" name="marketing">
                    SMS 수신
                  </Checkbox>
                  <Checkbox value="dm" name="marketing">
                    DM 수신
                  </Checkbox>
                  <Checkbox value="email" name="marketing">
                    이메일 수신
                  </Checkbox>
                </CheckboxGroup>
              </FormField>
            </FormItem>

            <FormActions>
              <Button type="submit">변경</Button>
            </FormActions>
          </Form>
        </div>
      </div>
    </SidebarLayout>
  );
};

export default Edit;
