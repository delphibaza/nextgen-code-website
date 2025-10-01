import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Icon from '@/components/ui/icon';

export default function Index() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-border">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Code2" size={32} className="text-primary" />
            <span className="text-2xl font-bold text-foreground">NEXTGENCODE</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-foreground hover:text-primary transition-colors">
              Главная
            </button>
            <button onClick={() => scrollToSection('courses')} className="text-foreground hover:text-primary transition-colors">
              Курсы
            </button>
            <button onClick={() => scrollToSection('about')} className="text-foreground hover:text-primary transition-colors">
              О нас
            </button>
            <button onClick={() => scrollToSection('reviews')} className="text-foreground hover:text-primary transition-colors">
              Отзывы
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-foreground hover:text-primary transition-colors">
              Контакты
            </button>
          </div>

          <Button onClick={() => scrollToSection('contact')} className="hidden md:flex">
            Записаться
          </Button>

          <button className="md:hidden">
            <Icon name="Menu" size={24} />
          </button>
        </nav>
      </header>

      <main className="pt-20">
        <section id="home" className={`container mx-auto px-4 py-20 md:py-32 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Начни карьеру в
                <span className="text-primary"> программировании</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Обучайся у лучших специалистов индустрии. Получай практические навыки. 
                Создавай реальные проекты с первого дня.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => scrollToSection('courses')} className="text-lg">
                  Выбрать курс
                  <Icon name="ArrowRight" size={20} className="ml-2" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => scrollToSection('about')}>
                  Узнать больше
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">5000+</div>
                  <div className="text-sm text-muted-foreground">Студентов</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-secondary">95%</div>
                  <div className="text-sm text-muted-foreground">Трудоустройство</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Курсов</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/img/6fc97a9e-5369-4c4f-ba35-9488f72707f3.jpg" 
                alt="Students learning to code" 
                className="rounded-2xl shadow-2xl animate-fade-in"
              />
            </div>
          </div>
        </section>

        <section id="benefits" className="bg-muted/30 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Почему выбирают нас</h2>
              <p className="text-xl text-muted-foreground">Преимущества обучения в NEXTGENCODE</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-2 hover:border-primary transition-all hover:scale-105 duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Icon name="Rocket" size={32} className="text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Быстрый старт</CardTitle>
                  <CardDescription className="text-base">
                    Начните программировать с первого урока. Никаких скучных теорий — только практика
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-secondary transition-all hover:scale-105 duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Icon name="Users" size={32} className="text-secondary" />
                  </div>
                  <CardTitle className="text-2xl">Менторство</CardTitle>
                  <CardDescription className="text-base">
                    Опытные разработчики из ведущих IT-компаний помогут на каждом этапе обучения
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-primary transition-all hover:scale-105 duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Icon name="Briefcase" size={32} className="text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Трудоустройство</CardTitle>
                  <CardDescription className="text-base">
                    Помощь в составлении резюме, подготовке к собеседованиям и поиске работы
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-secondary transition-all hover:scale-105 duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Icon name="FolderGit2" size={32} className="text-secondary" />
                  </div>
                  <CardTitle className="text-2xl">Реальные проекты</CardTitle>
                  <CardDescription className="text-base">
                    Создавайте портфолио из реальных проектов, которые впечатлят работодателей
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-primary transition-all hover:scale-105 duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Icon name="Clock" size={32} className="text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Гибкий график</CardTitle>
                  <CardDescription className="text-base">
                    Учитесь в удобное время. Все материалы доступны 24/7
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-secondary transition-all hover:scale-105 duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-4">
                    <Icon name="Award" size={32} className="text-secondary" />
                  </div>
                  <CardTitle className="text-2xl">Сертификат</CardTitle>
                  <CardDescription className="text-base">
                    Получите подтверждение ваших навыков от признанной образовательной платформы
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        <section id="courses" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Популярные курсы</h2>
              <p className="text-xl text-muted-foreground">Выберите направление для старта карьеры</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Icon name="Code" size={64} className="text-white" />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">Frontend разработка</CardTitle>
                  <CardDescription className="text-base">
                    React, TypeScript, современные инструменты разработки
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Icon name="Clock" size={16} className="mr-2" />
                      6 месяцев
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Icon name="BarChart" size={16} className="mr-2" />
                      Для начинающих
                    </div>
                    <Button className="w-full">Подробнее</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
                  <Icon name="Database" size={64} className="text-white" />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">Backend разработка</CardTitle>
                  <CardDescription className="text-base">
                    Node.js, базы данных, API, архитектура приложений
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Icon name="Clock" size={16} className="mr-2" />
                      8 месяцев
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Icon name="BarChart" size={16} className="mr-2" />
                      Средний уровень
                    </div>
                    <Button className="w-full">Подробнее</Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <Icon name="Smartphone" size={64} className="text-white" />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">Mobile разработка</CardTitle>
                  <CardDescription className="text-base">
                    React Native, iOS и Android приложения
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Icon name="Clock" size={16} className="mr-2" />
                      7 месяцев
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Icon name="BarChart" size={16} className="mr-2" />
                      Для начинающих
                    </div>
                    <Button className="w-full">Подробнее</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="process" className="bg-muted/30 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Как проходит обучение</h2>
              <p className="text-xl text-muted-foreground">Простой путь от новичка до профессионала</p>
            </div>

            <div className="max-w-4xl mx-auto space-y-8">
              <div className="flex gap-6 items-start animate-slide-in">
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Выбор курса и регистрация</h3>
                  <p className="text-muted-foreground text-lg">
                    Выберите направление, которое вам интересно. Получите доступ к платформе и познакомьтесь с ментором.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start animate-slide-in" style={{ animationDelay: '0.1s' }}>
                <div className="flex-shrink-0 w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Изучение материалов</h3>
                  <p className="text-muted-foreground text-lg">
                    Смотрите видеоуроки, читайте статьи, изучайте примеры кода. Все материалы структурированы от простого к сложному.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start animate-slide-in" style={{ animationDelay: '0.2s' }}>
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Практические задания</h3>
                  <p className="text-muted-foreground text-lg">
                    Применяйте полученные знания на практике. Создавайте реальные проекты с ревью кода от менторов.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start animate-slide-in" style={{ animationDelay: '0.3s' }}>
                <div className="flex-shrink-0 w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Финальный проект</h3>
                  <p className="text-muted-foreground text-lg">
                    Разработайте полноценное приложение, которое станет ключевым элементом вашего портфолио.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start animate-slide-in" style={{ animationDelay: '0.4s' }}>
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  5
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Трудоустройство</h3>
                  <p className="text-muted-foreground text-lg">
                    Помощь в составлении резюме, подготовке к собеседованиям и поиске работы мечты.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="reviews" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Истории успеха</h2>
              <p className="text-xl text-muted-foreground">Что говорят наши выпускники</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                      <Icon name="User" size={32} className="text-primary" />
                    </div>
                    <div>
                      <CardTitle>Анна Петрова</CardTitle>
                      <CardDescription>Frontend разработчик в Yandex</CardDescription>
                    </div>
                  </div>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Icon key={i} name="Star" size={16} fill="currentColor" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    "За 6 месяцев я перешла из маркетинга в программирование. Менторы помогли разобраться 
                    в сложных темах, а практические задания научили думать как разработчик."
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center">
                      <Icon name="User" size={32} className="text-secondary" />
                    </div>
                    <div>
                      <CardTitle>Дмитрий Соколов</CardTitle>
                      <CardDescription>Fullstack в стартапе</CardDescription>
                    </div>
                  </div>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Icon key={i} name="Star" size={16} fill="currentColor" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    "Курс дал не просто знания, а уверенность в своих силах. Сейчас работаю в классной 
                    команде и делаю то, что люблю. Лучшая инвестиция в себя!"
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                      <Icon name="User" size={32} className="text-primary" />
                    </div>
                    <div>
                      <CardTitle>Мария Иванова</CardTitle>
                      <CardDescription>Mobile developer в VK</CardDescription>
                    </div>
                  </div>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Icon key={i} name="Star" size={16} fill="currentColor" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    "Поддержка кураторов на протяжении всего обучения была невероятной. Они верили в меня 
                    даже когда я сомневалась. Теперь я разработчик в компании мечты!"
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="about" className="bg-muted/30 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-6">О платформе NEXTGENCODE</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Мы создали образовательную платформу, которая помогает людям менять свою жизнь через 
                обучение программированию. С 2020 года мы выпустили более 5000 специалистов, которые 
                работают в ведущих IT-компаниях России и мира.
              </p>
              <p className="text-lg text-muted-foreground mb-12">
                Наша миссия — сделать качественное IT-образование доступным для каждого. Мы верим, 
                что программирование — это не только востребованная профессия, но и способ мышления, 
                который открывает безграничные возможности для самореализации.
              </p>
              <div className="grid md:grid-cols-4 gap-8">
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">2020</div>
                  <div className="text-muted-foreground">Год основания</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-secondary mb-2">50+</div>
                  <div className="text-muted-foreground">Экспертов</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary mb-2">5000+</div>
                  <div className="text-muted-foreground">Выпускников</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-secondary mb-2">95%</div>
                  <div className="text-muted-foreground">Трудоустройство</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Начните обучение сегодня</h2>
                <p className="text-xl text-muted-foreground">
                  Оставьте заявку и наш менеджер свяжется с вами в течение 15 минут
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Записаться на курс</CardTitle>
                  <CardDescription>Заполните форму и мы подберем программу обучения специально для вас</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Ваше имя</label>
                      <Input placeholder="Иван Иванов" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Email</label>
                      <Input type="email" placeholder="ivan@example.com" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Телефон</label>
                      <Input type="tel" placeholder="+7 (999) 999-99-99" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Интересующий курс</label>
                      <select className="w-full px-3 py-2 border border-input rounded-md bg-background">
                        <option>Frontend разработка</option>
                        <option>Backend разработка</option>
                        <option>Mobile разработка</option>
                        <option>Fullstack разработка</option>
                        <option>Data Science</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Комментарий</label>
                      <Textarea placeholder="Расскажите о себе и своих целях..." rows={4} />
                    </div>
                    <Button type="submit" size="lg" className="w-full">
                      Отправить заявку
                      <Icon name="Send" size={20} className="ml-2" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Icon name="Code2" size={28} className="text-primary" />
                <span className="text-xl font-bold">NEXTGENCODE</span>
              </div>
              <p className="text-sm opacity-80">
                Образовательная платформа для будущих разработчиков
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Обучение</h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li><button>Все курсы</button></li>
                <li><button>Для начинающих</button></li>
                <li><button>Для опытных</button></li>
                <li><button>Корпоративное обучение</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Компания</h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li><button>О нас</button></li>
                <li><button>Вакансии</button></li>
                <li><button>Блог</button></li>
                <li><button>Контакты</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Социальные сети</h3>
              <div className="flex gap-4">
                <button className="hover:text-primary transition-colors">
                  <Icon name="Github" size={24} />
                </button>
                <button className="hover:text-primary transition-colors">
                  <Icon name="Linkedin" size={24} />
                </button>
                <button className="hover:text-primary transition-colors">
                  <Icon name="Twitter" size={24} />
                </button>
                <button className="hover:text-primary transition-colors">
                  <Icon name="Youtube" size={24} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
            <p>© 2024 NEXTGENCODE. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
