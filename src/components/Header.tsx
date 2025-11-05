import { Container, Group, Text, Box } from '@mantine/core';
import { UserCircle } from 'lucide-react';

export function Header() {
  return (
    <header
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E8E8E8',
        padding: '16px 0',
      }}
    >
      <Container size="xl">
        <Group justify="space-between">
          <Group gap="xs">
            <Box
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#EA3A4D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 600,
                fontSize: '16px',
              }}
            >
              hh
            </Box>
            <Text size="lg" fw={600} c="#232134">
              .FrontEnd
            </Text>
          </Group>
          <Group gap="md">
            <Text size="md" c="#5E96FC" style={{ cursor: 'pointer' }}>
              Вакансии FE
            </Text>
            <Group gap={8}>
              <UserCircle size={20} color="#ACADB9" />
              <Text size="md" c="#ACADB9" style={{ cursor: 'pointer' }}>
                Обо мне
              </Text>
            </Group>
          </Group>
        </Group>
      </Container>
    </header>
  );
}
