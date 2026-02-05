mod parse_line;
mod types;

use crate::parse_line::parse_line;
use std::fs;

fn main() {
    let input = fs::read_to_string("../input.txt").expect("failed to read input.txt");

    for line in input.lines() {
        let step = parse_line(line);
        println!("{:?}", step);
    }
}
