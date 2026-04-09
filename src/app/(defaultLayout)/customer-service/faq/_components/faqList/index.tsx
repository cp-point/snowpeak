import { Accordion } from '@/components/accordion';
import { AccordionContent } from '@/components/accordion/AccordionContent.ui';
import { AccordionItem } from '@/components/accordion/AccordionItem.ui';
import { AccordionTrigger } from '@/components/accordion/AccordionTrigger.ui';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';

import styles from './FaqList.module.scss';

export interface FaqData {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FaqList = ({ data }: { data: FaqData[] }) => {
  return (
    <>
      {data.length > 0 ? (
        <Accordion type="single" className={styles.container}>
          {data.map(item => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>
                <div className={styles.type}>Q</div>
                <div className={styles['question-box']}>
                  <div className={styles.category}>{item.category}</div>
                  <div className={styles.question}>{item.question}</div>
                </div>
              </AccordionTrigger>
              <AccordionContent className={styles['accordion-content']}>
                <div className={styles.content}>
                  <div className={styles.type}>A</div>
                  <div className={styles.answer}>{item.answer}</div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <>
          <EmptyPlaceholder>
            <EmptyPlaceholderWarningIcon />
            <EmptyPlaceholderDescription>
              등록된 게시물이 없습니다.
            </EmptyPlaceholderDescription>
          </EmptyPlaceholder>
          {/* <EmptyPlaceholder>
            <EmptyPlaceholderWarningIcon />
            <EmptyPlaceholderDescription>
              검색 결과가 없습니다.
              <br />
              입력한 내용을 다시 한번 확인해 주세요.
            </EmptyPlaceholderDescription>
          </EmptyPlaceholder> */}
        </>
      )}
    </>
  );
};
