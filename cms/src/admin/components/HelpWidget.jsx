import { Box, Flex, Typography, Divider } from '@strapi/design-system';
import { Link } from 'react-router-dom';

const Step = ({ n, title, children }) => (
  <Flex gap={3} alignItems="flex-start">
    <Flex
      justifyContent="center"
      alignItems="center"
      width="2.2rem"
      height="2.2rem"
      shrink={0}
      background="primary600"
      borderRadius="50%"
    >
      <Typography variant="pi" fontWeight="bold" textColor="neutral0">
        {n}
      </Typography>
    </Flex>
    <Box>
      <Typography variant="omega" fontWeight="semiBold">
        {title}
      </Typography>
      <Typography variant="pi" textColor="neutral600" tag="p">
        {children}
      </Typography>
    </Box>
  </Flex>
);

export default function HelpWidget() {
  return (
    <Box height="100%" overflow="auto" paddingRight={2}>
      <Flex direction="column" gap={4} alignItems="stretch">
        <Typography variant="pi" textColor="neutral600" tag="p">
          Короткая подсказка для тех, кто наполняет сайт. Разделы слева
          (Специальности, Новости, Кафедры и т.д.) уже подписаны по-русски.
        </Typography>

        <Divider />

        <Step n="1" title="Как добавить или сменить фото">
          Зайдите в нужный раздел слева → откройте запись (например,
          новость) → нажмите на поле «Image» / «Photo» → «Add an asset» →
          перетащите фото или выберите с компьютера → «Save» справа
          вверху. Чтобы заменить фото — так же откройте поле и загрузите
          новое вместо старого.
        </Step>

        <Step n="2" title="Как изменить текст">
          Откройте нужную запись, кликните в текстовое поле и
          отредактируйте — затем «Save». Если запись уже опубликована,
          после сохранения нажмите ещё «Publish», иначе изменения не
          появятся на сайте.
        </Step>

        <Step n="3" title="Язык записи vs язык этой программы">
          Кнопки RU / TJ / EN вверху при редактировании записи — это язык
          её содержимого на сайте (например, текст новости на трёх
          языках). Это отдельно от языка самой программы Strapi: его
          можно сменить на русский в профиле — иконка справа вверху →
          Profile → Interface language. Таджикского языка для интерфейса
          самой программы, к сожалению, не существует — только для
          контента сайта.
        </Step>

        <Divider />

        <Typography variant="pi">
          <Link to="/content-manager">Перейти к разделам сайта →</Link>
        </Typography>
      </Flex>
    </Box>
  )
}
