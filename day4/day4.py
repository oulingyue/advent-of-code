def process_input(file_name: str):
    try: 
        with open(file_name, mode='r', encoding='utf-8') as file:
            commands = []
            for each in file:
                commands.append(each.strip('\n'))
            return commands 
    except FileNotFoundError:
        print(f'{file_name} not found.')
        return None
    except OSError: 
        print('Unknown error opening directive file')
        return None
    
def string_commands(input: str) -> int:
    ans = []
    curr = 0
    for each in input: 
        print(ans)
        if (curr >= len(ans)) or (ans[curr] != each):
            ans.append(each)
            curr = 0 
        else:
            curr = (curr + 1) % len(ans)
    return len(ans)

def parse_line(input: str) -> int:
    i = 1
    while i < len(input):
        ans = [set() for k in range(i)]
        flag = 0
        for idx, each in enumerate(input):
            if each != '?':
                ans[idx % len(ans)].add(each)
        for each in ans:
            if len(each)>1:
                flag = 1
        if flag == 0:
            return i
        else:
            i += 1
            
    return len(input)

def part1(file: str) -> int: 
    commands = process_input(file)
    print(commands)
    ans = 0
    for each in commands:
        line = parse_line(each)
        print(line)
        ans += line
    return ans

def part2(file:str) -> int:
    commands = ''.join(process_input(file))
    return parse_line(commands)


def main():
    # copy and paste input into a input.txt and try 
    print(part1('input.txt'))
    print(part2('input.txt'))
    return 0

if __name__ == "__main__":
    main()
