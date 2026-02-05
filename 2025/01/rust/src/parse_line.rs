use crate::types::Step;

pub fn parse_line(line: &str) -> Step {
    let mut chars = line.chars();

    let direction = chars.next().expect("line must have at least one character");
    let amount: u32 = chars
        .collect::<String>()
        .parse()
        .expect("amount must be a number");

    Step { direction, amount }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_valid_lines() {
        let cases = [
            (
                "L12",
                Step {
                    direction: 'L',
                    amount: 12,
                },
            ),
            (
                "R0",
                Step {
                    direction: 'R',
                    amount: 0,
                },
            ),
        ];

        for (input, expected) in cases {
            assert_eq!(parse_line(input), expected, "input={input}");
        }
    }
}
