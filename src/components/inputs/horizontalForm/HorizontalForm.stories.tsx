import { HorizontalForm } from '.';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/buttons/button';
import { Checkbox } from '@/components/inputs/checkbox';
import { CheckboxGroup } from '@/components/inputs/checkbox/CheckboxGroup.ui';
import { Radio } from '@/components/inputs/radio';
import { RadioGroup } from '@/components/inputs/radio/RadioGroup.ui';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';

import { HorizontalFormActions } from './HorizontalFormActions.ui';
import { HorizontalFormAsterisk } from './HorizontalFormAsterisk.ui';
import { HorizontalFormContent } from './HorizontalFormContent.ui';
import { HorizontalFormDescription } from './HorizontalFormDescription.ui';
import { HorizontalFormField } from './HorizontalFormField.ui';
import { HorizontalFormItem } from './HorizontalFormItem.ui';
import { HorizontalFormLabel } from './HorizontalFormLabel.ui';
import { HorizontalFormMessage } from './HorizontalFormMessage.ui';
import { HorizontalFormRow } from './HorizontalFormRow.ui';

import type { Meta, StoryObj } from '@storybook/react';
import type { SubmitErrorHandler, SubmitHandler } from 'react-hook-form';

const meta = {
  title: 'Inputs/HorizontalForm',
  component: HorizontalForm,
  argTypes: {},
} satisfies Meta<typeof HorizontalForm>;

export default meta;
type Story = StoryObj<typeof Button>;

const schema = z
  .object({
    email: z.string().email('올바른 이메일을 입력해주세요'),
    password: z.string().min(8, '비밀번호는 8자 이상이어야 합니다'),
    passwordConfirm: z.string(),
    name: z.string().min(2, '이름은 2자 이상이어야 합니다'),
    gender: z.string().min(1, '성별을 선택해주세요'),
    interests: z.array(z.string()).min(1, '관심사를 1개 이상 선택해주세요'),
    role: z.string().min(1, '역할을 선택해주세요'),
    bio: z
      .string()
      .min(10, '자기소개는 10자 이상 입력해주세요')
      .max(200, '자기소개는 200자 이하로 입력해주세요'),
  })
  .refine(data => data.password === data.passwordConfirm, {
    message: '비밀번호가 일치하지 않습니다',
    path: ['passwordConfirm'],
  });

export const Default = {
  parameters: {
    layout: 'padded',
  },
  render: () => {
    return (
      <HorizontalForm rowGap="4rem" columnGap="4rem">
        <h2 className="hide">회원가입</h2>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="email">
              이메일
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="email"
                  type="email"
                  placeholder="이메일을 입력해주세요"
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                이메일을 입력해주세요
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>

        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="password" width="20rem">
              비밀번호
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="password"
                  type="password"
                  placeholder="비밀번호를 입력해주세요"
                />
              </HorizontalFormField>
              <HorizontalFormDescription>
                8자 이상의 안전한 비밀번호
              </HorizontalFormDescription>
              <HorizontalFormMessage>
                비밀번호를 입력해주세요
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>

          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="passwordConfirm" width="20rem">
              비밀번호 확인
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="passwordConfirm"
                  type="password"
                  placeholder="비밀번호를 입력해주세요"
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                비밀번호를 입력해주세요
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>

        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="name">
              이름
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField block id="name" placeholder="이름을 입력해주세요" />
              </HorizontalFormField>
              <HorizontalFormMessage>이름을 입력해주세요</HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>

          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="gender">
              성별
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <RadioGroup>
                  <Radio value="male">남성</Radio>
                  <Radio value="female">여성</Radio>
                </RadioGroup>
              </HorizontalFormField>
              <HorizontalFormMessage>성별을 선택해주세요</HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>

          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="interests">
              관심사
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <CheckboxGroup>
                  <Checkbox value="sports">스포츠</Checkbox>
                  <Checkbox value="music">음악</Checkbox>
                  <Checkbox value="reading">독서</Checkbox>
                </CheckboxGroup>
              </HorizontalFormField>
              <HorizontalFormDescription>
                복수 선택이 가능
              </HorizontalFormDescription>
              <HorizontalFormMessage>
                관심사를 1개 이상 선택해주세요
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>

        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="role">
              역할
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Select block placeholder="역할을 선택해주세요">
                  <SelectOption value="user">일반 사용자</SelectOption>
                  <SelectOption value="admin">관리자</SelectOption>
                </Select>
              </HorizontalFormField>
              <HorizontalFormDescription>
                서비스에서 사용할 권한
              </HorizontalFormDescription>
              <HorizontalFormMessage>역할을 선택해주세요</HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>

          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="bio">
              자기소개
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Textarea
                  block
                  id="bio"
                  placeholder="자기소개를 입력해주세요"
                />
              </HorizontalFormField>
              <HorizontalFormDescription>
                10자 이상 200자 이하로 자유롭게 작성해주세요
              </HorizontalFormDescription>
              <HorizontalFormMessage>
                자기소개를 입력해주세요
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>

        <HorizontalFormActions>
          <Button type="submit">가입하기</Button>
        </HorizontalFormActions>
      </HorizontalForm>
    );
  },
} satisfies Story;

export const Usage = {
  parameters: {
    layout: 'padded',
  },
  render: () => {
    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm<Schema>({
      resolver: zodResolver(schema),
      defaultValues: {
        email: '',
        password: '',
        passwordConfirm: '',
        name: '',
        gender: '',
        interests: [],
        role: '',
        bio: '',
      },
    });

    const onValid: SubmitHandler<Schema> = data => {
      console.log('valid', data);
    };

    const onInvalid: SubmitErrorHandler<Schema> = errors => {
      console.log('invalid', errors);
    };

    return (
      <HorizontalForm
        onSubmit={event => {
          event.preventDefault();
          void handleSubmit(onValid, onInvalid)(event);
        }}
      >
        <h2 className="hide">회원가입</h2>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="email">
              이메일
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="email"
                  type="email"
                  placeholder="이메일을 입력해주세요"
                  invalid={!!errors.email}
                  {...register('email')}
                />
              </HorizontalFormField>
              {errors.email && (
                <HorizontalFormMessage>
                  {errors.email.message}
                </HorizontalFormMessage>
              )}
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>

        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="password">
              비밀번호
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="password"
                  type="password"
                  placeholder="비밀번호를 입력해주세요"
                  invalid={!!errors.password}
                  {...register('password')}
                />
              </HorizontalFormField>
              <HorizontalFormDescription>
                8자 이상의 안전한 비밀번호
              </HorizontalFormDescription>
              {errors.password && (
                <HorizontalFormMessage>
                  {errors.password.message}
                </HorizontalFormMessage>
              )}
            </HorizontalFormContent>
          </HorizontalFormItem>

          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="passwordConfirm">
              비밀번호 확인
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="passwordConfirm"
                  type="password"
                  placeholder="비밀번호를 입력해주세요"
                  invalid={!!errors.passwordConfirm}
                  {...register('passwordConfirm')}
                />
              </HorizontalFormField>
              {errors.passwordConfirm && (
                <HorizontalFormMessage>
                  {errors.passwordConfirm.message}
                </HorizontalFormMessage>
              )}
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>

        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="name">
              이름
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  id="name"
                  placeholder="이름을 입력해주세요"
                  invalid={!!errors.name}
                  {...register('name')}
                />
              </HorizontalFormField>
              {errors.name && (
                <HorizontalFormMessage>
                  {errors.name.message}
                </HorizontalFormMessage>
              )}
            </HorizontalFormContent>
          </HorizontalFormItem>

          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="gender">
              성별
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <RadioGroup invalid={!!errors.gender}>
                  <Radio value="male" {...register('gender')}>
                    남성
                  </Radio>
                  <Radio value="female" {...register('gender')}>
                    여성
                  </Radio>
                </RadioGroup>
              </HorizontalFormField>
              {errors.gender && (
                <HorizontalFormMessage>
                  {errors.gender.message}
                </HorizontalFormMessage>
              )}
            </HorizontalFormContent>
          </HorizontalFormItem>

          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="interests">
              관심사
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <CheckboxGroup invalid={!!errors.interests}>
                  <Checkbox value="sports" {...register('interests')}>
                    스포츠
                  </Checkbox>
                  <Checkbox value="music" {...register('interests')}>
                    음악
                  </Checkbox>
                  <Checkbox value="reading" {...register('interests')}>
                    독서
                  </Checkbox>
                </CheckboxGroup>
              </HorizontalFormField>
              <HorizontalFormDescription>
                복수 선택이 가능
              </HorizontalFormDescription>
              {errors.interests && (
                <HorizontalFormMessage>
                  {errors.interests.message}
                </HorizontalFormMessage>
              )}
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>

        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="role">
              역할
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Select
                  block
                  invalid={!!errors.role}
                  placeholder="역할을 선택해주세요"
                  {...register('role')}
                >
                  <SelectOption value="user">일반 사용자</SelectOption>
                  <SelectOption value="admin">관리자</SelectOption>
                </Select>
              </HorizontalFormField>
              <HorizontalFormDescription>
                서비스에서 사용할 권한
              </HorizontalFormDescription>
              {errors.role && (
                <HorizontalFormMessage>
                  {errors.role.message}
                </HorizontalFormMessage>
              )}
            </HorizontalFormContent>
          </HorizontalFormItem>

          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="bio">
              자기소개
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Textarea
                  block
                  id="bio"
                  placeholder="자기소개를 입력해주세요"
                  invalid={!!errors.bio}
                  {...register('bio')}
                />
              </HorizontalFormField>
              <HorizontalFormDescription>
                10자 이상 200자 이하로 자유롭게 작성해주세요
              </HorizontalFormDescription>
              {errors.bio && (
                <HorizontalFormMessage>
                  {errors.bio.message}
                </HorizontalFormMessage>
              )}
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>

        <HorizontalFormActions>
          <Button type="submit">가입하기</Button>
        </HorizontalFormActions>
      </HorizontalForm>
    );
  },
} satisfies Story;

type Schema = z.infer<typeof schema>;
