'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { ConfirmDialog } from '@/features/mypage/confirmDialog';
import { InfoList } from '@/features/mypage/infoList';
import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import { Form } from '@/components/inputs/form';
import { FormActions } from '@/components/inputs/form/FormActions.ui';
import { FormAsterisk } from '@/components/inputs/form/FormAsterisk.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { FormMessage } from '@/components/inputs/form/FormMessage.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';

import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';
import { MypageContentHeaderRight } from '../mypageContentHeader/MypageContentHeaderRight.ui';
import styles from './OrderDeliveryInfo.module.scss';

import type { SubmitErrorHandler, SubmitHandler } from 'react-hook-form';

const schema = z.object({
  name: z.string().min(1, '받는 분을 입력해 주세요.'),
  phone: z.string().min(1, '연락처를 입력해 주세요.'),
  address: z.string().min(1, '주소를 입력해 주세요.'),
  message: z
    .string()
    .max(50, '배송 메시지는 최대 50자까지 입력할 수 있어요.')
    .optional(),
});

type Schema = z.infer<typeof schema>;

export const OrderDeliveryInfo = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Schema>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      phone: '',
      address: '',
      message: '',
    },
  });

  const onSubmit: React.FormEventHandler<HTMLFormElement> = e => {
    void handleSubmit(onValid, onInvalid)(e);
  };

  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showDeliveryDialog, setShowDeliveryDialog] = useState(false);
  const onValid: SubmitHandler<Schema> = data => {
    console.log('valid', data);
    setShowDeliveryDialog(false);
    setShowConfirmDialog(true);
  };

  const onInvalid: SubmitErrorHandler<Schema> = errors => {
    console.log('invalid', errors);
  };

  const handleCancel = () => {
    setShowConfirmDialog(false);
  };

  const handleConfirm = () => {
    setShowConfirmDialog(false);
    setShowDeliveryDialog(false);
  };

  const infoItems = [
    { label: '이름', value: '홍설희' },
    { label: '연락처', value: '010-1234-5678' },
    {
      label: '주소',
      value: '부산 강서구 녹산산단382로14번가길 29(송정동) 1층 미금기업',
    },
    {
      label: '배송 메세지',
      value: '배송 전 연락부탁드립니다.',
    },
  ];
  return (
    <>
      <MypageContentHeader>
        <MypageContentHeaderLeft className={styles['order-header']}>
          <MypageContentHeaderHeading>배송지 정보</MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
        <MypageContentHeaderRight>
          <Dialog
            open={showDeliveryDialog}
            onOpenChange={setShowDeliveryDialog}
          >
            <DialogTrigger asChild>
              <Button size="xsmall">배송지 변경</Button>
            </DialogTrigger>
            <DialogContent maxWidth="50rem">
              <DialogTitle>배송지 변경</DialogTitle>
              <DialogBox className={styles['dialog-box']}>
                <h2 className="hide">배송지 수정</h2>
                <Form onSubmit={onSubmit}>
                  <FormItem>
                    <FormLabel htmlFor="name">
                      받는 분
                      <FormAsterisk />
                    </FormLabel>
                    <FormField>
                      <TextField
                        id="name"
                        placeholder="홍설희"
                        block
                        size="large"
                        invalid={!!errors.name}
                        {...register('name')}
                      />
                    </FormField>
                    {errors.name && (
                      <FormMessage>{errors.name.message}</FormMessage>
                    )}
                  </FormItem>
                  <FormItem>
                    <FormLabel htmlFor="name">
                      연락처
                      <FormAsterisk />
                    </FormLabel>
                    <FormField>
                      <TextField
                        id="name"
                        placeholder="010-1234-5678"
                        block
                        size="large"
                        invalid={!!errors.phone}
                        {...register('phone')}
                      />
                    </FormField>
                    {errors.phone && (
                      <FormMessage>{errors.phone.message}</FormMessage>
                    )}
                  </FormItem>
                  <FormItem>
                    <FormLabel htmlFor="postcode">
                      주소
                      <FormAsterisk />
                    </FormLabel>
                    <div className={styles['address-fields']}>
                      <FormField className={styles['button-field']}>
                        <TextField
                          id="postcode"
                          type="number"
                          placeholder="우편번호"
                          block
                          disabled
                          size="large"
                        />
                        <Button size="large" variant="outline">
                          검색
                        </Button>
                      </FormField>
                      <FormField>
                        <TextField
                          id="address"
                          placeholder="주소"
                          block
                          disabled
                          size="large"
                        />
                      </FormField>
                      <FormField>
                        <TextField
                          id="detailAddress"
                          placeholder="상세주소를 입력해 주세요."
                          block
                          size="large"
                          invalid={!!errors.address}
                          {...register('phone')}
                        />
                      </FormField>
                      {errors.address && (
                        <FormMessage>{errors.address.message}</FormMessage>
                      )}
                    </div>
                  </FormItem>
                  <FormItem>
                    <FormLabel htmlFor="bio">배송 메세지</FormLabel>
                    <FormField>
                      <Textarea
                        block
                        id="bio"
                        placeholder="배송 메세지를 입력해 주세요."
                      />
                    </FormField>
                  </FormItem>

                  <FormActions className={styles['form-actions']}>
                    <Button
                      type="button"
                      size="large"
                      color="gray"
                      block
                      onClick={() => {
                        setShowDeliveryDialog(false);
                      }}
                    >
                      취소
                    </Button>
                    <Button type="submit" size="large" block disabled>
                      변경
                    </Button>
                  </FormActions>
                </Form>
              </DialogBox>
            </DialogContent>
          </Dialog>
        </MypageContentHeaderRight>
      </MypageContentHeader>

      <InfoList columns="18rem 19rem auto 35rem" items={infoItems} />

      {showConfirmDialog && (
        <ConfirmDialog
          open={showConfirmDialog}
          onOpenChange={setShowConfirmDialog}
          description="배송지 변경 하시겠습니까?"
          onCancel={handleCancel}
          onConfirm={handleConfirm}
          cancelLabel="취소"
          confirmLabel="확인"
        />
      )}
    </>
  );
};
