def parse(file_name: str) -> list | None :
    try: 
        with open(file_name, mode='r', encoding='utf-8') as file:
            buttons = []
            for each in file:
                buttons = each.split(' ')

            for idx, each in enumerate(buttons): 
                buttons[idx] = each.strip('[]')
            return buttons

    except FileNotFoundError:
        print(f'{file_name} not found.')
        return None

    except OSError:
        print("Error opening directives file")
        return None
    
def operate(num: 'str', button: str) -> str:
    if len(button) == 1:
        num += button
        return num.strip('0')
    elif len(button) == 2 :
        if button[0] == '*':
            return str(int(num) * int(button[1]))
        else:
            return str(int(num) // int(button[1]))
    elif button == 'oct':
        ans = ''
        iter = int(num)
        while iter // 8 != 0:
            ans = str(iter % 8) + ans
            iter = iter // 8
        if len(ans) < 1:
            return '0'
        return str(iter) + ans
    elif button == 'bksp':
        if len(num) > 1:
            return num[:-1]
        else:
            return '0'
    else: 
        ans = ''
        target = button[0]
        final = button[-1]
        for each in num:
            if each == target:
                ans += final
            else:
                ans += each
        return ans

def part1(file_name: str):
    """
    create a set
    compute (?): recursive
        tree? stack?
        recurse(curr value, set, buttons)
            for each button 
                if adding the value turns into value not in set
                    add to set
                    add to set -> recurse()
            return set        
    put in set 
    return sum of elements in the set 
    """
    def operate_num(curr: str, ans: set, buttons: list, iteration: int) -> set:
        stack = []
        for each in buttons:
            if operate(curr,each) not in ans:
                new = operate(curr, each)
                ans.add(new)
                stack.append(new)
        iteration -=1
        while iteration > 0:
            print(stack)
            for i in range(len(stack)):
                number = stack.pop(0)
                for each in buttons:
                    if operate(number, each) not in ans:
                        new = operate(number, each)
                        ans.add(new)
                        stack.append(new)
            iteration -= 1 
        return ans
    
    ans = set('0')
    curr = '0'
    buttons = parse(file_name)
    ans = operate_num(curr, ans, buttons, 3)
    return sum(map(int,ans)), sorted(map(int,ans))

def part2(file_name: str):
    """
    create a set
    compute (?): recursive
        tree? stack?
        recurse(curr value, set, buttons)
            for each button 
                if adding the value turns into value not in set
                    add to set
                    add to set -> recurse()
            return set        
    put in set 
    return sum of elements in the set 
    """
    def operate_num(curr: str, ans: set, buttons: list) -> set:
        stack = []
        for each in buttons:
            if operate(curr,each) not in ans:
                new = operate(curr, each)
                ans.add(new)
                stack.append(new)
        while len(stack) > 0:
            for i in range(len(stack)):
                number = stack.pop(0)
                for each in buttons:
                    if (operate(number, each) not in ans) and (len(str(operate(number,each))) < 5):
                        new = operate(number, each)
                        ans.add(new)
                        stack.append(new)
            
        return ans
    
    ans = set('0')
    curr = '0'
    buttons = parse(file_name)
    ans = operate_num(curr, ans, buttons)
    return sum(map(int,ans)),len(ans)


def main():
    # print(part1('input.txt'))
    # print(part2('input.txt'))
    return 0

if __name__ == "__main__":
    main()