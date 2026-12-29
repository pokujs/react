import { afterEach, assert, test } from 'poku';
import { useEffect } from 'react';
import { cleanup, render, screen, waitFor } from '../src/index.ts';

afterEach(cleanup);

const Greeting = ({ name }: { name: string }) => <h3>Hello {name}</h3>;

await test('waitFor retries a failed assertion and returns the updated greeting', async () => {
  const view = render(<Greeting name='Ada' />);
  let attempts = 0;

  const greeting = await waitFor(({ bind }) => {
    assert.strictEqual(typeof bind, 'function');
    const text = screen.getByRole('heading').textContent;
    if (++attempts === 1) view.rerender(<Greeting name='Grace' />);
    assert.strictEqual(text, 'Hello Grace');
    return text;
  });

  assert.strictEqual(attempts, 2);
  assert.strictEqual(greeting, 'Hello Grace');
});

test('rerender updates component props in place', async () => {
  const view = render(<Greeting name='Ada' />);

  assert.strictEqual(
    screen.getByRole('heading', { level: 3 }).textContent,
    'Hello Ada'
  );

  view.rerender(<Greeting name='Grace' />);

  assert.strictEqual(
    screen.getByRole('heading', { level: 3 }).textContent,
    'Hello Grace'
  );
});

test('unmount runs effect cleanup logic', async () => {
  let cleaned = false;

  const WithEffect = () => {
    useEffect(() => {
      return () => {
        cleaned = true;
      };
    }, []);

    return <span>Mounted</span>;
  };

  const view = render(<WithEffect />);
  assert.strictEqual(cleaned, false);

  view.unmount();
  assert.strictEqual(cleaned, true);
});
