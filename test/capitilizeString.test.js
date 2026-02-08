import capitalizeString from '../src/capitalizeString';

test('with string', () =>{
    expect(capitalizeString('pneumonoultramicroscopicsilicovolcanoconiosis'))
        .toBe('Pneumonoultramicroscopicsilicovolcanoconiosis');
});

test('throws error when no argument', () => {
    expect(capitalizeString()).toBeUndefined();
});

test('throws error with a non-string argument', () => {
    expect(() => capitalizeString(44)).toThrow(TypeError);
})
